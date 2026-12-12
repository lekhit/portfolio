---
title: "Answering a query without reading the data"
description: "How a static analyzer can prove a query has no results, and why it is allowed to be unsure but never wrong."
date: 2026-12-12
tags: ["Rust", "static analysis", "SysQL"]
---

The fastest way to read a log file is to not open it.

For our programming languages course at UC Davis, Shray Arora and I built SysQL, a small language for recording which programs run on a Linux machine. You tell it what to watch, and later you ask about what it saw:

```sql
RECORD processes WHERE name = 'curl' FOR 30
SELECT time, pid FROM processes WHERE name = 'ssh'
```

The `RECORD` line is compiled into a filter that runs inside the kernel. Anything that isn't `curl` is thrown away before it costs anything. So look at the second line again. If that was the only recording ever made, there is no point searching the log for `ssh`. It can't be there.

My part of the project was teaching SysQL to notice that.

## The compiled filter already has the answer

SysQL keeps a history of every recording. For each one, the analyzer recompiles the original statement and looks at the kernel filter that comes out:

```c
/comm == "curl" && uid == 0/
```

From that it works out what the recording could possibly have kept: programs named `curl`, run by user 0, within a window of time. A query is checked against each recording in turn. If every one of them is ruled out, the answer is an empty table and the log stays closed.

## Unsure is fine, wrong is not

There are two ways to be mistaken. The analyzer could read the log when it didn't need to, which wastes a little time. Or it could skip the log when a match was in there, which gives the user a false answer.

Only the first is acceptable, so every doubt goes the same way. If the analyzer meets a filter it doesn't understand, or a line of history it can't parse, it assumes that recording kept everything.

## Did it hold up?

I tested it with random recordings and 10,000 random queries, and compared each decision with what the real interpreter found.

| Decision | Queries |
|---|---|
| Skipped, and correct to | 5,955 |
| Skipped, and wrong | 0 |
| Read the log and found nothing | 1,249 |

About 60% of those queries never touched the data. The 1,249 in the last row are the price of being careful.

The benefit grows with the log, because the analyzer's cost depends on how many recordings you made and not on how much they captured. On a log with 200,000 rows, a query that had to run took about 4.4 seconds. A skipped one came back almost instantly.

## The bug it uncovered

Skipping is only safe if the history accounts for every row in the log, and at first it didn't. The recorder wrote its history line after a recording finished. Press Ctrl-C halfway through and you were left with rows that no recording admitted to.

The recorder now writes an unfinished entry before the first row lands, then replaces it at the end. Writing down exactly what a skip relies on is what makes a gap like that visible.

The code is [on GitHub](https://github.com/shrayarora8/sysql), along with [a fuller description of the analyzer](https://github.com/shrayarora8/sysql/blob/master/ANALYZER.md).
