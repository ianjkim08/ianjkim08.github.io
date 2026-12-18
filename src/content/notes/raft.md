---
title: "In Search of an Understandable Consensus Algorithm (Raft)"
authors: Ongaro, Ousterhout
year: 2014
venue: USENIX ATC 2014
url: https://raft.github.io/raft.pdf
tags: [systems]
summary: "consensus algorithm designed mainly to be easy to understand. as strong as paxos but split into parts you can think about one at a time"
---

**problem:** replicated systems need multiple machines to agree on the same order of operations, even when some crash. paxos does this but it's famously hard to understand (and even harder to implement right). can you make an equivalent one where understandability is the main goal?

**the 3 parts:**
- **leader election:** one server is leader. if followers stop hearing from it, one of them starts an election. randomized timeouts so split votes are rare
- **log replication:** leader takes commands, appends to its log, copies them to followers. an entry is committed once a majority has it
- **safety:** only a server whose log is at least as up to date as a majority's can become leader, so committed stuff never gets lost

- membership changes go through a transitional config so you never end up with two majorities at once

**thoughts:**
- runs etcd, consul, lots of databases now
- i like the bigger point: if engineers can't understand an algorithm they won't implement it right, no matter how elegant the proof is
- same basic ingredients (single writer + ordered log that followers replay) show up in most replicated storage systems
