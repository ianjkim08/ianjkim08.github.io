---
title: "In Search of an Understandable Consensus Algorithm (Raft)"
authors: Ongaro, Ousterhout
year: 2014
venue: USENIX ATC 2014
url: https://raft.github.io/raft.pdf
tags: [systems]
summary: A consensus algorithm designed first to be easy to understand. It is as strong as Paxos but split into parts you can reason about one at a time.
---

## The question

Replicated systems need several machines to agree on the same sequence of operations, even
when some crash. Paxos solves this, but it is famously hard to understand and harder to
implement correctly. Can you design an equivalent algorithm where understandability is the
main goal?

## The design

Raft splits consensus into three mostly separate problems:

- **Leader election.** One server is the leader. If followers stop hearing from it, one of
  them starts an election. Randomized timeouts make split votes rare.
- **Log replication.** The leader accepts commands, appends them to its log, and copies them
  to followers. An entry is committed once a majority has it.
- **Safety.** Only a server whose log is at least as up to date as a majority's can become
  leader, so committed entries are never lost.

Changes to the set of servers go through a transitional configuration, so the cluster never
has two majorities at once.

## Why it matters

Raft is now behind etcd, Consul and many databases. It also makes a broader point I agree
with: if engineers can't understand an algorithm, they won't implement it correctly, however
elegant the proof. The same ingredients, a single writer and an ordered log that followers
replay, show up in most replicated storage systems.
