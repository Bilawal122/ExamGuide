'use client';
import React, { useState, useMemo, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, Shuffle, RotateCw,
  CheckCircle2, XCircle, Sparkles, Filter, BookOpen,
  Brain, Layers, ArrowRight, Award, Eye, EyeOff,
  Target, Zap, RefreshCw
} from 'lucide-react';

/* ============================================================
   LECTURE METADATA — colour-coded per lecture, mock-exam tagged
   ============================================================ */
const LECTURES = {
  L1:  { num: '01', name: 'Foundations',          color: '#2563eb', tint: '#eff6ff', ink: '#1e3a8a', mockQ: 'Q1' },
  L2:  { num: '02', name: 'Parallel Computing',   color: '#ea580c', tint: '#fff7ed', ink: '#9a3412', mockQ: null },
  L3:  { num: '03', name: 'Architectural Models', color: '#7c3aed', tint: '#f5f3ff', ink: '#5b21b6', mockQ: null },
  L4:  { num: '04', name: 'IPC & Middleware',     color: '#0d9488', tint: '#f0fdfa', ink: '#115e59', mockQ: 'Q2' },
  L5:  { num: '05', name: 'Blockchain',           color: '#dc2626', tint: '#fef2f2', ink: '#7f1d1d', mockQ: null },
  L10: { num: '10', name: 'Security & CIA',       color: '#9d174d', tint: '#fdf2f8', ink: '#831843', mockQ: 'Q4' },
  L11: { num: '11', name: 'Transactions',         color: '#166534', tint: '#f0fdf4', ink: '#14532d', mockQ: 'Q3' },
};

const MOCK_LECTURES = ['L1', 'L4', 'L10', 'L11'];

/* ============================================================
   FLASHCARDS — 100+ cards across all 7 lectures
   ============================================================ */
const FLASHCARDS = [
  // ===== LECTURE 1 — FOUNDATIONS (Q1) =====
  { id: 1, l: 'L1', q: 'What is a distributed system?', a: 'A collection of independent computers that appears to its users as a single coherent system, communicating via message passing over a network.' },
  { id: 2, l: 'L1', q: 'What is middleware?', a: 'A software layer between the OS and the application that hides networking and platform differences and provides standard communication services.' },
  { id: 3, l: 'L1', q: 'Three middleware service examples?', a: 'Remote procedure calls (RPC), message queues, data serialisation, and service discovery frameworks.' },
  { id: 4, l: 'L1', q: 'Distributed vs parallel systems — key difference?', a: 'Parallel: tightly coupled, often shared memory, focused on speed. Distributed: loosely coupled, network communication, focused on cooperation and scale.' },
  { id: 5, l: 'L1', q: 'What is cluster computing?', a: 'Multiple commodity computers connected via a high-speed network, operating together as one supercomputer-level resource.' },
  { id: 6, l: 'L1', q: 'Five typical examples of distributed systems?', a: 'The Internet, intranets, mobile/ubiquitous computing, the World Wide Web, and cloud computing platforms.' },
  { id: 7, l: 'L1', q: 'Three cloud service models?', a: 'IaaS (raw infrastructure), PaaS (development platform), SaaS (finished application).' },
  { id: 8, l: 'L1', q: 'Define IaaS with an example', a: 'Infrastructure as a Service: rent virtualised compute, storage, networking. e.g. AWS EC2.' },
  { id: 9, l: 'L1', q: 'Define PaaS with an example', a: 'Platform as a Service: rent a development platform without managing infrastructure. e.g. Heroku, Vercel.' },
  { id: 10, l: 'L1', q: 'Define SaaS with an example', a: 'Software as a Service: rent complete applications via browser. e.g. Gmail, Notion.' },
  { id: 11, l: 'L1', q: 'List all 8 NFRs', a: 'Heterogeneity, Concurrency, Fault Tolerance, Scalability, Confidentiality, Integrity, Openness, Transparency.' },
  { id: 12, l: 'L1', q: 'Define heterogeneity (NFR)', a: 'Components run on different hardware, OSes, languages, and data formats. The system must ensure they interoperate seamlessly.' },
  { id: 13, l: 'L1', q: 'Define concurrency (NFR)', a: 'Multiple users and processes accessing shared resources simultaneously without inconsistencies, conflicts, or corruption.' },
  { id: 14, l: 'L1', q: 'Define fault tolerance (NFR)', a: 'The ability to detect failures, isolate faulty components, and recover while maintaining service availability.', mockFocus: true },
  { id: 15, l: 'L1', q: 'Why is fault tolerance hard in distributed systems? (3 reasons)', a: '1) Partial failures — slow networks look identical to dead nodes. 2) No global view — no single component sees the full state. 3) Cascading failures — one failure ripples to dependent services.', mockFocus: true },
  { id: 16, l: 'L1', q: 'Define scalability (NFR)', a: 'The system handles growth in users, devices, or transactions without significant performance degradation.' },
  { id: 17, l: 'L1', q: 'Define confidentiality (NFR)', a: 'Sensitive data is protected from unauthorised disclosure, typically via encryption.' },
  { id: 18, l: 'L1', q: 'Define integrity (NFR)', a: 'Data remains accurate and protected from unauthorised modification, typically via hashes and digital signatures.' },
  { id: 19, l: 'L1', q: 'Define openness (NFR)', a: 'The system is built using publicly available standards and interfaces, enabling multi-vendor interoperability and evolution.', mockFocus: true },
  { id: 20, l: 'L1', q: 'Define transparency (NFR)', a: 'The system hides its internal complexity from users — it appears as one unified service even though many components exist.', mockFocus: true },
  { id: 21, l: 'L1', q: 'Transparency vs Openness in one line', a: 'Transparency hides internal complexity FROM USERS. Openness exposes standards TO DEVELOPERS so different vendors can interoperate.', mockFocus: true },
  { id: 22, l: 'L1', q: 'Concrete example of transparency', a: 'Google Drive — your file just exists, you have no idea which data centre stores it or how many copies are kept.', mockFocus: true },
  { id: 23, l: 'L1', q: 'Concrete example of openness', a: 'The World Wide Web — HTTP, HTML, TCP/IP are open standards, which is why a Chrome browser can talk to an Apache server on Linux.', mockFocus: true },
  { id: 24, l: 'L1', q: 'Five key challenges in distributed systems?', a: 'Heterogeneity, concurrency, fault tolerance, security, scalability.' },
  { id: 25, l: 'L1', q: 'Why no global state in distributed systems?', a: 'No single process has complete knowledge of the entire system at any given moment, and each node has its own clock — making synchronisation hard.' },

  // ===== LECTURE 2 — PARALLEL COMPUTING =====
  { id: 26, l: 'L2', q: 'Define parallel computing', a: 'Using multiple processors simultaneously to solve a single problem by dividing it into concurrent sub-tasks.' },
  { id: 27, l: 'L2', q: 'Why did frequency scaling end (~2004)?', a: 'Increasing clock speed produced too much heat and consumed too much power. Physics imposed a ceiling on how fast a single core could run.' },
  { id: 28, l: 'L2', q: 'State Moore\'s Law', a: 'The number of transistors on an integrated circuit doubles approximately every 18–24 months.' },
  { id: 29, l: 'L2', q: 'What is the "new" Moore\'s Law?', a: 'Transistor density still grows, but extra transistors go into more cores, not faster clocks. Computers became wider, not faster.' },
  { id: 30, l: 'L2', q: 'SISD — meaning + example', a: 'Single Instruction Single Data. Traditional sequential single-CPU machines.' },
  { id: 31, l: 'L2', q: 'SIMD — meaning + example', a: 'Single Instruction Multiple Data. One instruction applied to many data elements at once. e.g. GPUs, vector processors.' },
  { id: 32, l: 'L2', q: 'MISD — meaning', a: 'Multiple Instruction Single Data. Multiple processors execute different instructions on the same data stream. Rare, mostly theoretical.' },
  { id: 33, l: 'L2', q: 'MIMD — meaning + example', a: 'Multiple Instruction Multiple Data. Different instructions on different data streams. e.g. modern multi-core CPUs and computing clusters.' },
  { id: 34, l: 'L2', q: 'Five common parallel computing applications?', a: 'Weather forecasting, scientific simulations, AI/ML, big-data analytics, image and video processing.' },
  { id: 35, l: 'L2', q: 'Why is parallel computing necessary today?', a: 'Single-CPU performance has plateaued, datasets are huge, time-critical apps demand speed, and modern hardware already has multiple cores by default.' },

  // ===== LECTURE 3 — ARCHITECTURAL MODELS =====
  { id: 36, l: 'L3', q: 'Three layers of distributed architecture?', a: 'Application (top), middleware (middle), platform (OS + hardware + network) at the bottom.' },
  { id: 37, l: 'L3', q: 'Three middleware technology examples?', a: 'CORBA, Java RMI, REST APIs.' },
  { id: 38, l: 'L3', q: 'CORBA stands for?', a: 'Common Object Request Broker Architecture — enables communication between distributed objects across different programming languages.' },
  { id: 39, l: 'L3', q: 'What does Java RMI do?', a: 'Remote Method Invocation — allows Java programs to invoke methods on remote objects as if they were local.' },
  { id: 40, l: 'L3', q: 'How does client–server architecture work?', a: 'Clients send requests, the server processes them and returns a response. Request–response cycle.' },
  { id: 41, l: 'L3', q: 'Main limitation of single-server architecture?', a: 'A single server becomes a performance bottleneck and a single point of failure under heavy load.' },
  { id: 42, l: 'L3', q: 'Three layers in multi-tier architecture?', a: 'User Interface, Processing (business logic), Data.' },
  { id: 43, l: 'L3', q: 'Advantages of multi-tier architecture?', a: 'Improved fault tolerance, easier maintenance, thin clients, improved data consistency, layers can be scaled independently.' },
  { id: 44, l: 'L3', q: 'Limitations of multi-tier architecture?', a: 'Increased communication overhead and higher latency due to multiple cross-layer interactions.' },
  { id: 45, l: 'L3', q: 'What is multiple-server architecture?', a: 'Several identical servers share the load, with requests distributed among them. Improves performance, scalability, and fault tolerance.' },
  { id: 46, l: 'L3', q: 'What does a proxy server do?', a: 'Acts as an intermediary between clients and origin servers. Often caches frequently requested data, reduces traffic, and adds a security layer.' },
  { id: 47, l: 'L3', q: 'Four advantages of proxy servers?', a: 'Reduced network traffic, lower latency through caching, improved security via firewall, faster response times.' },
  { id: 48, l: 'L3', q: 'Define peer-to-peer (P2P) architecture', a: 'A decentralised model where every node (peer) acts as both client and server. No central authority. Classic example: Napster.' },
  { id: 49, l: 'L3', q: 'P2P advantages?', a: 'Highly scalable, no expensive central servers, fault tolerant, balanced network load.' },
  { id: 50, l: 'L3', q: 'P2P limitations?', a: 'Complex system design, security challenges, copyright and legal issues.' },

  // ===== LECTURE 4 — IPC & MIDDLEWARE (Q2) =====
  { id: 51, l: 'L4', q: 'Define inter-process communication (IPC)', a: 'Mechanisms allowing processes on different machines to communicate across a network using structured messages.' },
  { id: 52, l: 'L4', q: 'Two basic message-passing operations?', a: 'Send (transmit a message) and Receive (collect a message).' },
  { id: 53, l: 'L4', q: 'Synchronous communication?', a: 'Sender waits until receiver acknowledges. Both sides block. Tightly coordinated and blocking.' },
  { id: 54, l: 'L4', q: 'Asynchronous communication?', a: 'Sender fires the message and continues immediately. Receiver retrieves it later. Non-blocking — better throughput.' },
  { id: 55, l: 'L4', q: 'Define a socket', a: 'A communication endpoint between two processes — identified by an IP address + port number combination.' },
  { id: 56, l: 'L4', q: 'IP vs port — what does each identify?', a: 'IP address identifies the machine. Port number identifies the specific process on that machine.' },
  { id: 57, l: 'L4', q: 'Common port assignments?', a: '80 = HTTP, 443 = HTTPS, 22 = SSH, 25 = SMTP.' },
  { id: 58, l: 'L4', q: 'What is port scanning?', a: 'An attacker systematically probes port numbers to discover which services are running on a target system, then looks for exploitable weaknesses.' },
  { id: 59, l: 'L4', q: 'UDP — three key properties', a: 'Connectionless (no handshake), unreliable (no delivery guarantee), fast with minimal overhead (8-byte header).', mockFocus: true },
  { id: 60, l: 'L4', q: 'TCP — three key properties', a: 'Connection-oriented (three-way handshake), reliable with acknowledgements and retransmission, ordered delivery (20+ byte header).', mockFocus: true },
  { id: 61, l: 'L4', q: 'UDP vs TCP — header sizes?', a: 'UDP: 8 bytes. TCP: 20+ bytes. UDP\'s smaller header is part of why it\'s faster.' },
  { id: 62, l: 'L4', q: 'Why does video conferencing prefer UDP over TCP?', a: 'Real-time apps need fresh data, not complete data. A 200ms TCP retransmission stall is jarring; a single dropped UDP frame is barely noticeable.', mockFocus: true },
  { id: 63, l: 'L4', q: 'Typical UDP use cases?', a: 'Live video streaming, voice/video calls, online gaming, real-time systems — anywhere freshness beats completeness.' },
  { id: 64, l: 'L4', q: 'Typical TCP use cases?', a: 'Web browsing, email, file transfer, online banking — anywhere reliable, complete delivery matters more than speed.' },
  { id: 65, l: 'L4', q: 'Define MOM (Message-Oriented Middleware)', a: 'A software layer that lets distributed components communicate by sending messages through queues or topics. Sender and receiver are decoupled in time.', mockFocus: true },
  { id: 66, l: 'L4', q: 'Main advantage of MOM in high-workload systems?', a: 'Decouples sender from receiver. If consumers are overwhelmed or briefly down, messages queue up and process when capacity returns. Smooths spikes, improves scalability.', mockFocus: true },
  { id: 67, l: 'L4', q: 'MOM real-world tools?', a: 'RabbitMQ, Apache Kafka, AWS SQS, Azure Service Bus.' },
  { id: 68, l: 'L4', q: 'What is RPC middleware?', a: 'Remote Procedure Call — lets a program invoke functions on a remote server as if they were local. Middleware handles networking, formatting, response.' },
  { id: 69, l: 'L4', q: 'What is web middleware?', a: 'Sits between web servers and application services. Handles HTTP request routing, authentication, logging, and API processing.' },
  { id: 70, l: 'L4', q: 'Three middleware types you must know?', a: 'MOM (Message-Oriented), RPC (Remote Procedure Call), Web Middleware.' },

  // ===== LECTURE 5 — BLOCKCHAIN =====
  { id: 71, l: 'L5', q: 'Define blockchain', a: 'A distributed digital ledger that records transactions in a sequence of cryptographically linked blocks across a network of computers.' },
  { id: 72, l: 'L5', q: 'Who introduced blockchain and when?', a: 'Satoshi Nakamoto (pseudonym) in 2008, as the underlying technology for Bitcoin.' },
  { id: 73, l: 'L5', q: 'Six characteristics of blockchain?', a: 'Decentralisation, distributed replication, immutability, transparency & traceability, cryptographic security, consensus-based validation.' },
  { id: 74, l: 'L5', q: 'Why is blockchain immutable?', a: 'Each block contains the cryptographic hash of the previous block. Modifying any block changes its hash, which invalidates every following block — the tampering is immediately visible.' },
  { id: 75, l: 'L5', q: 'How does Proof of Work work?', a: 'Miners compete to solve a computational puzzle (find a hash satisfying difficulty conditions). The first to solve it adds the next block. Hard to compute, easy to verify.' },
  { id: 76, l: 'L5', q: 'How does Proof of Stake work?', a: 'Validators are selected based on the amount of cryptocurrency they have staked. More stake = higher chance of selection.' },
  { id: 77, l: 'L5', q: 'PoW vs PoS — energy difference?', a: 'PoW requires huge computational effort (solving puzzles), so it\'s extremely energy-hungry. PoS just selects by stake, no puzzle-solving — far less energy.' },
  { id: 78, l: 'L5', q: 'Five blockchain applications?', a: 'Cryptocurrencies, supply chain management, healthcare records, digital identity, smart contracts.' },
  { id: 79, l: 'L5', q: 'What is a smart contract?', a: 'A programmable agreement that automatically executes when predefined conditions are met. Built on platforms like Ethereum.' },
  { id: 80, l: 'L5', q: 'Why is decentralisation valuable?', a: 'Eliminates single points of failure, removes reliance on intermediaries, improves transparency, and resists censorship.' },

  // ===== LECTURE 10 — SECURITY (Q4) =====
  { id: 81, l: 'L10', q: 'Two security approaches?', a: 'Proactive (prevent attacks: encryption, access controls, secure design) and Reactive (respond to incidents: forensics, patches, response plans).' },
  { id: 82, l: 'L10', q: 'What does CIA Triad stand for?', a: 'Confidentiality, Integrity, Availability — the cornerstone of information security.', mockFocus: true },
  { id: 83, l: 'L10', q: 'Define Confidentiality (CIA)', a: 'Information is accessible only to those authorised to see it. Goal: prevent unauthorised disclosure.', mockFocus: true },
  { id: 84, l: 'L10', q: 'Define Integrity (CIA)', a: 'Data is accurate, complete, and unaltered. Goal: prevent unauthorised modification.', mockFocus: true },
  { id: 85, l: 'L10', q: 'Define Availability (CIA)', a: 'Systems and data are accessible to authorised users when needed. Goal: prevent service disruption.', mockFocus: true },
  { id: 86, l: 'L10', q: 'Why is Confidentiality harder in distributed systems?', a: 'Data travels over networks between nodes — every hop is an interception opportunity. Encryption needed at every layer, not just at the database.', mockFocus: true },
  { id: 87, l: 'L10', q: 'Why is Integrity harder in distributed systems?', a: 'Multiple replicas must stay consistent. A tampered message can propagate across all replicas before detection — corrupting the whole system.', mockFocus: true },
  { id: 88, l: 'L10', q: 'Why is Availability harder in distributed systems?', a: 'A DDoS can hit multiple distributed entry points simultaneously, and one overwhelmed service can cascade. (Counter: redundancy also helps resilience.)', mockFocus: true },
  { id: 89, l: 'L10', q: 'Vulnerability vs Threat vs Attack', a: 'Vulnerability = weakness. Threat = potential event that could exploit it. Attack = mechanism by which the threat is realised.' },
  { id: 90, l: 'L10', q: 'Three threat categories and CIA mapping', a: 'Leakage → Confidentiality. Tampering → Integrity. Vandalism → Availability.', mockFocus: true },
  { id: 91, l: 'L10', q: 'Real-world Leakage example?', a: '2019 Google Cloud misconfiguration exposing 100M+ Firebase records without authentication.' },
  { id: 92, l: 'L10', q: 'Real-world Tampering example?', a: 'BGP hijacking — attackers alter routing tables to redirect and modify internet traffic in transit.' },
  { id: 93, l: 'L10', q: 'Real-world Vandalism example?', a: '2018 GitHub DDoS — 1.35 Tbps, the largest recorded at the time.' },
  { id: 94, l: 'L10', q: 'Five key attack types?', a: 'Eavesdropping, Masquerading, Message Tampering (MitM), Replay, DoS/DDoS.', mockFocus: true },
  { id: 95, l: 'L10', q: 'Eavesdropping — type, CIA, countermeasure', a: 'Passive attack. Violates Confidentiality. Counter: end-to-end encryption (TLS/HTTPS) — attacker sees bytes but can\'t read them.', mockFocus: true },
  { id: 96, l: 'L10', q: 'Why is eavesdropping hard to detect?', a: 'The attacker is only reading data, not modifying it — there\'s no service disruption. Requires monitoring tools to spot.' },
  { id: 97, l: 'L10', q: 'Masquerading — definition + 4 forms', a: 'Pretending to be a legitimate user/service. Forms: IP spoofing, session hijacking, DNS spoofing, rogue node injection. Violates C+I.', mockFocus: true },
  { id: 98, l: 'L10', q: 'Masquerading countermeasure?', a: 'Strong authentication: mutual TLS, signed tokens (JWT with proper validation), multi-factor authentication.', mockFocus: true },
  { id: 99, l: 'L10', q: 'Message Tampering / MitM — how it works', a: 'Attacker intercepts a message in transit and modifies it before forwarding. e.g. "Pay £100" becomes "Pay £10,000". Both ends unaware. Violates Integrity.', mockFocus: true },
  { id: 100, l: 'L10', q: 'MitM countermeasure?', a: 'Cryptographic message authentication codes (HMAC) or digital signatures so any modification is detectable.', mockFocus: true },
  { id: 101, l: 'L10', q: 'Replay attack — how it works', a: 'Attacker captures a legitimate (often encrypted) message and retransmits it later. The system accepts it as authentic because it really is. Violates I+C.', mockFocus: true },
  { id: 102, l: 'L10', q: 'Replay attack countermeasure?', a: 'Nonces (unique random numbers per message) or timestamps with strict validity windows so the same message can\'t be reused.', mockFocus: true },
  { id: 103, l: 'L10', q: 'DoS vs DDoS', a: 'DoS: one attacker, easy to block by blacklisting the source IP. DDoS: thousands of compromised machines (a botnet) from many IPs — near-impossible to blacklist.', mockFocus: true },
  { id: 104, l: 'L10', q: 'Why DDoS especially dangerous in microservices?', a: 'Cascading failures: when one service is overwhelmed, dependents start timing out and failing too — chain reaction can take down the whole system even though most services were never directly attacked.', mockFocus: true },
  { id: 105, l: 'L10', q: 'Two extra dangers of DDoS in cloud?', a: 'Distributed attack surface (many entry points) and runaway auto-scaling costs (cloud spins up more instances, ballooning the bill before failure).', mockFocus: true },
  { id: 106, l: 'L10', q: 'DoS/DDoS countermeasures?', a: 'Rate limiting, traffic filtering, CDN-level DDoS protection (Cloudflare, AWS Shield), well-tuned auto-scaling boundaries.' },

  // ===== LECTURE 11 — TRANSACTIONS & GLOBAL STATE (Q3) =====
  { id: 107, l: 'L11', q: 'Define a transaction', a: 'A sequence of operations that must execute as a single logical unit. Either everything succeeds, or nothing takes effect.', mockFocus: true },
  { id: 108, l: 'L11', q: 'What does ACID stand for?', a: 'Atomicity, Consistency, Isolation, Durability — the four guarantees of reliable transactions.', mockFocus: true },
  { id: 109, l: 'L11', q: 'Atomicity — definition + example', a: 'All operations succeed or none take effect. e.g. bank transfer: if the deduction succeeds but the credit fails, the deduction is rolled back.', mockFocus: true },
  { id: 110, l: 'L11', q: 'Atomicity mechanism?', a: 'Write-ahead logging — every change is recorded in a log before being applied. On crash, the log is replayed to undo incomplete transactions.', mockFocus: true },
  { id: 111, l: 'L11', q: 'Consistency — definition + example', a: 'A transaction takes the system from one valid state to another, enforcing rules. e.g. you can\'t transfer £500 from a £200 account because it would create a negative balance.', mockFocus: true },
  { id: 112, l: 'L11', q: 'Isolation — definition + example', a: 'Concurrent transactions don\'t interfere; each behaves as if running alone. e.g. two simultaneous ATM withdrawals from the same account — one completes before the other reads, preventing double-spend.', mockFocus: true },
  { id: 113, l: 'L11', q: 'Isolation mechanism?', a: 'Locking and concurrency control — one transaction may temporarily lock a resource, forcing others to wait until it finishes.', mockFocus: true },
  { id: 114, l: 'L11', q: 'Durability — definition + example', a: 'Once committed, transaction effects are permanent. e.g. once a payment is confirmed, the record persists even if the data centre loses power, because it\'s written to disk and replicated.', mockFocus: true },
  { id: 115, l: 'L11', q: 'Durability mechanism?', a: 'Stable storage (write to disk) and replication across multiple nodes so data survives single-node failures.', mockFocus: true },
  { id: 116, l: 'L11', q: 'Define global state', a: 'The combined state of all processes plus all messages currently in transit, at a single moment in time.', mockFocus: true },
  { id: 117, l: 'L11', q: 'Why is a consistent global snapshot hard? (3 reasons)', a: '1) No global clock — different machines have different notions of time. 2) Messages in transit aren\'t at sender or receiver. 3) No single observer sees the full system at once.', mockFocus: true },
  { id: 118, l: 'L11', q: 'The "no global clock" challenge?', a: 'Each node\'s clock drifts independently. You can\'t reliably say "event X on Node A happened before event Y on Node B" using physical timestamps.', mockFocus: true },
  { id: 119, l: 'L11', q: 'Solution to ordering events without a global clock?', a: 'Logical clocks (e.g. Lamport timestamps) enforce ordering without needing physical time.', mockFocus: true },
  { id: 120, l: 'L11', q: 'Distributed garbage collection — what makes it hard?', a: 'An object is garbage only when no process anywhere holds a reference — including references inside messages still in transit. No node has the full picture.' },
  { id: 121, l: 'L11', q: 'GC solution in distributed systems?', a: 'Reference counting across all nodes — track how many references exist; reclaim only when the count reaches zero.' },
  { id: 122, l: 'L11', q: 'Define distributed deadlock', a: 'A set of processes spread across multiple machines, each waiting for a resource held by another, forming a circular wait. None can proceed.', mockFocus: true },
  { id: 123, l: 'L11', q: 'Three distributed deadlock detection methods?', a: '1) Centralised — one node gathers wait-for info from all others. 2) Probe-based — probe message sent along wait chain; cycle if it returns. 3) Timeouts — assume deadlock after threshold.', mockFocus: true },
  { id: 124, l: 'L11', q: 'How does probe-based detection work?', a: 'When a process waits beyond a threshold, it sends a probe message along its wait-for chain. Each waiting process forwards the probe. If it returns to the originator, a cycle exists.', mockFocus: true },
  { id: 125, l: 'L11', q: 'How is a distributed deadlock resolved?', a: 'The system selects a victim process (typically the one with least work done or lowest priority), aborts it, rolling back its transaction and releasing its locks.', mockFocus: true },
  { id: 126, l: 'L11', q: 'Distributed termination conditions?', a: 'Both: (1) all processes are idle, AND (2) no messages are in transit — simultaneously.' },
  { id: 127, l: 'L11', q: 'Why is distributed termination tricky?', a: 'A process can look idle while a message is still on its way. When the message arrives, the "idle" process becomes active again — so both conditions must hold at once.' },
];

/* ============================================================
   QUIZ QUESTIONS — 50 multiple-choice
   ============================================================ */
const QUIZ = [
  // L1
  { id: 1, l: 'L1', q: 'Which is NOT one of the 8 non-functional requirements?', opts: ['Concurrency', 'Latency', 'Openness', 'Transparency'], correct: 1, why: 'Latency is a performance characteristic, not one of the 8 NFRs. The 8 are: Heterogeneity, Concurrency, Fault Tolerance, Scalability, Confidentiality, Integrity, Openness, Transparency.' },
  { id: 2, l: 'L1', q: 'Why is fault tolerance especially hard in distributed systems?', opts: ['CPUs are slow', 'Partial failures look identical to network slowness', 'RAM is too expensive', 'Compilers have bugs'], correct: 1, why: 'A slow node and a dead node look the same to other nodes. Detection itself is unreliable, plus there\'s no global view and cascading failures amplify damage.' },
  { id: 3, l: 'L1', q: 'Transparency in distributed systems means:', opts: ['Open-source code is public', 'Internal complexity is hidden from users', 'All logs are public', 'The standards are open'], correct: 1, why: 'Transparency = hiding complexity FROM USERS so the system feels like one machine. Don\'t confuse it with openness (open standards).' },
  { id: 4, l: 'L1', q: 'Best example of openness as an NFR?', opts: ['Google Drive', 'The World Wide Web (HTTP, HTML, TCP/IP)', 'macOS', 'AWS console'], correct: 1, why: 'The Web is built on publicly available standards — that\'s why a Chrome browser can talk to an Apache server on Linux. That\'s exactly what openness means.' },
  { id: 5, l: 'L1', q: 'Which cloud model gives you a finished application via browser?', opts: ['IaaS', 'PaaS', 'SaaS', 'BaaS'], correct: 2, why: 'SaaS = Software as a Service. e.g. Gmail, Notion. IaaS rents raw infrastructure, PaaS rents a development platform.' },
  { id: 6, l: 'L1', q: 'Distributed vs parallel systems — the key distinction?', opts: ['Distributed has shared memory', 'Parallel uses network communication', 'Distributed is loosely coupled with network msgs; parallel is tightly coupled with shared memory', 'They\'re the same thing'], correct: 2, why: 'Parallel = tightly coupled, often shared memory, focused on speed. Distributed = loosely coupled, network messages, focused on cooperation.' },
  { id: 7, l: 'L1', q: 'Middleware sits between which layers?', opts: ['Application and OS', 'Hardware and OS', 'User and screen', 'Browser and bookmark'], correct: 0, why: 'Middleware sits between the application and the OS/network, hiding networking complexity from app developers.' },
  { id: 8, l: 'L1', q: 'Which is NOT a typical example of a distributed system?', opts: ['The Internet', 'A standalone scientific calculator', 'Cloud computing', 'The World Wide Web'], correct: 1, why: 'A standalone calculator is a single device with no network, no message passing, no cooperation between nodes.' },

  // L2
  { id: 9, l: 'L2', q: 'Moore\'s Law states transistor count doubles every:', opts: ['6 months', '12 months', '18–24 months', '5 years'], correct: 2, why: 'Gordon Moore observed that transistor density doubles roughly every 18–24 months. Still broadly true, even though clock speeds plateaued.' },
  { id: 10, l: 'L2', q: 'The "new" Moore\'s Law means:', opts: ['Computers got faster', 'Computers got wider (more cores)', 'Computers got smaller', 'Moore retired'], correct: 1, why: 'After ~2004, extra transistors went into adding cores rather than increasing clock speed. Computers became wider, not faster.' },
  { id: 11, l: 'L2', q: 'GPUs are an example of which Flynn category?', opts: ['SISD', 'SIMD', 'MISD', 'MIMD'], correct: 1, why: 'GPUs apply the same instruction (e.g. a shader) to many pixels simultaneously — Single Instruction, Multiple Data.' },
  { id: 12, l: 'L2', q: 'Modern multi-core CPUs are which Flynn category?', opts: ['SISD', 'SIMD', 'MISD', 'MIMD'], correct: 3, why: 'Each core can execute different instructions on different data — Multiple Instruction, Multiple Data.' },
  { id: 13, l: 'L2', q: 'Why did frequency scaling end around 2004?', opts: ['Moore\'s Law was repealed', 'Heat and power consumption hit physical limits', 'Software got too complex', 'Customers stopped wanting fast CPUs'], correct: 1, why: 'Higher clock speeds = exponentially more heat and power draw. Physics put a ceiling on how fast a single core could run.' },

  // L3
  { id: 14, l: 'L3', q: 'Three layers of multi-tier architecture?', opts: ['Top, Middle, Bottom', 'User Interface, Processing, Data', 'Client, Server, Database', 'Frontend, Backend, Cloud'], correct: 1, why: 'The classic 3-tier split: UI (presentation), Processing (business logic), Data (database). Each can be scaled independently.' },
  { id: 15, l: 'L3', q: 'CORBA stands for:', opts: ['Common Object Request Broker Architecture', 'Cloud-Oriented Remote Backend Access', 'Centralised Object Resource Broker Application', 'Common Object Routing Buffered Access'], correct: 0, why: 'CORBA = Common Object Request Broker Architecture. It enables communication between distributed objects across different programming languages.' },
  { id: 16, l: 'L3', q: 'Main limitation of single-server client–server?', opts: ['Too cheap', 'Too secure', 'Single point of failure and performance bottleneck', 'Can\'t serve images'], correct: 2, why: 'One server = one bottleneck and one failure point. That\'s why we use multi-tier, multi-server, or P2P models for scale.' },
  { id: 17, l: 'L3', q: 'A classic peer-to-peer system example?', opts: ['Google Search', 'Napster', 'Microsoft Word', 'Adobe Photoshop'], correct: 1, why: 'Napster was an early P2P file-sharing system where every user shared music directly with every other user — no central server.' },

  // L4
  { id: 18, l: 'L4', q: 'UDP header size?', opts: ['4 bytes', '8 bytes', '16 bytes', '20 bytes'], correct: 1, why: 'UDP\'s header is 8 bytes — minimal overhead, part of why it\'s so fast. TCP\'s is 20+ bytes.' },
  { id: 19, l: 'L4', q: 'Why does video conferencing prefer UDP?', opts: ['Better security', 'UDP is reliable', 'Real-time apps need freshness over completeness; TCP retransmissions cause stalls', 'UDP encrypts traffic'], correct: 2, why: 'A dropped frame in a live call is barely noticeable. A 200ms TCP retransmission stall is jarring. UDP delivers what arrives, immediately.' },
  { id: 20, l: 'L4', q: 'A socket is identified by:', opts: ['Just IP address', 'Just port number', 'IP + port combined', 'MAC + port'], correct: 2, why: 'A socket = IP + port. The IP picks the machine, the port picks the specific process on that machine.' },
  { id: 21, l: 'L4', q: 'Port 443 is used for:', opts: ['HTTP', 'HTTPS', 'SSH', 'FTP'], correct: 1, why: '443 = HTTPS (encrypted web traffic). 80 = HTTP, 22 = SSH, 25 = SMTP.' },
  { id: 22, l: 'L4', q: 'MOM stands for:', opts: ['Message-Oriented Middleware', 'Multi-Object Manager', 'Modular Operation Module', 'Memory-Oriented Mainframe'], correct: 0, why: 'Message-Oriented Middleware. It lets components exchange messages through queues/topics, decoupling sender and receiver in time.' },
  { id: 23, l: 'L4', q: 'Main advantage of MOM in high-workload systems?', opts: ['It\'s free', 'Decouples sender and receiver in time, smoothing load spikes', 'Encrypts all messages', 'Reduces hardware costs'], correct: 1, why: 'When consumers are overwhelmed, messages queue up rather than blocking producers. That decoupling smooths spikes and dramatically improves scalability.' },
  { id: 24, l: 'L4', q: 'TCP is described as:', opts: ['Connectionless', 'Connection-oriented', 'Stateless', 'Wireless'], correct: 1, why: 'TCP requires a three-way handshake to establish a connection before data flows. UDP is connectionless.' },
  { id: 25, l: 'L4', q: 'Synchronous communication means:', opts: ['Both sides must agree on time', 'Sender waits for the receiver\'s acknowledgement', 'Messages are encrypted', 'Always uses TCP'], correct: 1, why: 'Synchronous = blocking. The sender waits for confirmation before continuing. Asynchronous = fire and forget.' },
  { id: 26, l: 'L4', q: 'Three middleware types you should know?', opts: ['MOM, RPC, Web', 'TCP, UDP, IP', 'IaaS, PaaS, SaaS', 'Client, Server, Proxy'], correct: 0, why: 'Message-Oriented Middleware (queues), Remote Procedure Call (remote functions that look local), and Web Middleware (HTTP routing/auth).' },
  { id: 27, l: 'L4', q: 'Port scanning is used by attackers to:', opts: ['Encrypt traffic', 'Discover which services are running on a target', 'Speed up downloads', 'Bypass firewalls'], correct: 1, why: 'Attackers systematically probe ports to find running services, then look for known vulnerabilities in those services.' },

  // L5
  { id: 28, l: 'L5', q: 'Blockchain was introduced in:', opts: ['1995 by Tim Berners-Lee', '2008 by Satoshi Nakamoto', '2014 by Vitalik Buterin', '2010 by Linus Torvalds'], correct: 1, why: 'Satoshi Nakamoto (pseudonym) introduced blockchain in 2008 as the underlying tech for Bitcoin. Vitalik Buterin later created Ethereum.' },
  { id: 29, l: 'L5', q: 'What makes blockchain immutable?', opts: ['Encryption only', 'Each block contains the previous block\'s hash, breaking the chain on tampering', 'Government regulation', 'Special hardware'], correct: 1, why: 'Each block stores the previous block\'s cryptographic hash. Modifying any block changes its hash, which breaks every following block — visible immediately.' },
  { id: 30, l: 'L5', q: 'Proof of Work\'s main downside?', opts: ['Too fast', 'Massive energy consumption', 'Centralisation', 'It\'s insecure'], correct: 1, why: 'PoW miners burn enormous amounts of electricity solving puzzles. Bitcoin\'s energy use rivals small countries\' — the main reason Ethereum moved to PoS.' },
  { id: 31, l: 'L5', q: 'Proof of Stake selects validators by:', opts: ['Random lottery', 'Geographic location', 'Amount of cryptocurrency staked', 'IP address'], correct: 2, why: 'In PoS, validators are chosen probabilistically based on how much cryptocurrency they\'ve staked. More stake = higher chance of being selected.' },

  // L10
  { id: 32, l: 'L10', q: 'The CIA Triad consists of:', opts: ['Cryptography, Identity, Authentication', 'Confidentiality, Integrity, Availability', 'Cyber, Internet, Applications', 'Confidentiality, Identification, Anonymity'], correct: 1, why: 'CIA = Confidentiality, Integrity, Availability. The cornerstone of information security — every security decision traces back to one or more.' },
  { id: 33, l: 'L10', q: 'Eavesdropping is what type of attack?', opts: ['Active', 'Passive', 'Physical', 'Social'], correct: 1, why: 'Eavesdropping is passive — the attacker only reads data, doesn\'t modify it. That\'s exactly why it\'s so hard to detect: nothing visibly disrupts service.' },
  { id: 34, l: 'L10', q: 'Eavesdropping primarily violates:', opts: ['Confidentiality', 'Integrity', 'Availability', 'All three'], correct: 0, why: 'Eavesdropping reads data the attacker shouldn\'t see — that\'s a Confidentiality breach. It doesn\'t modify data (Integrity) or take down service (Availability).' },
  { id: 35, l: 'L10', q: 'Man-in-the-Middle (message tampering) primarily violates:', opts: ['Confidentiality', 'Integrity', 'Availability', 'Authenticity'], correct: 1, why: 'MitM modifies messages in transit — that\'s Integrity. The lecture lists Integrity as the primary violation.' },
  { id: 36, l: 'L10', q: 'Best countermeasure for replay attacks?', opts: ['Stronger passwords', 'Nonces or timestamps with strict validity windows', 'Firewalls', 'Antivirus software'], correct: 1, why: 'Replay attacks work by re-sending captured legitimate messages. Nonces (unique-per-message) or short-validity timestamps make the same message un-reusable.' },
  { id: 37, l: 'L10', q: 'DoS vs DDoS — main difference?', opts: ['DoS uses many machines, DDoS uses one', 'DoS uses one machine, DDoS uses thousands (a botnet)', 'They\'re the same thing', 'DDoS only targets databases'], correct: 1, why: 'DoS = single source, easy to block by IP. DDoS = thousands of compromised machines (botnet) flooding from many IPs simultaneously — near-impossible to blacklist.' },
  { id: 38, l: 'L10', q: 'Why are DDoS attacks especially dangerous in microservices?', opts: ['Microservices are inherently weaker', 'Cascading failures: an overwhelmed service causes dependents to fail in a chain reaction', 'They cost more to defend', 'They use UDP'], correct: 1, why: 'Microservices depend on each other. One overwhelmed entry point can take down the whole system as dependent services time out and fail in turn.' },
  { id: 39, l: 'L10', q: 'IP spoofing is a form of:', opts: ['Eavesdropping', 'Masquerading', 'Replay', 'DoS'], correct: 1, why: 'IP spoofing = forging the source IP to impersonate a trusted node. That\'s pretending to be someone you\'re not — masquerading.' },
  { id: 40, l: 'L10', q: 'Best defence against eavesdropping?', opts: ['Firewalls', 'End-to-end encryption (TLS/HTTPS)', 'Stronger passwords', 'Antivirus'], correct: 1, why: 'Encryption means even if the attacker intercepts traffic, they see encrypted bytes that they can\'t read. Firewalls don\'t help once the attacker is on the network.' },
  { id: 41, l: 'L10', q: 'Three threat categories and CIA mapping?', opts: ['Leakage→C, Tampering→I, Vandalism→A', 'Leakage→I, Tampering→A, Vandalism→C', 'All three threats violate all three pillars equally', 'Leakage→A, Tampering→C, Vandalism→I'], correct: 0, why: 'Leakage = data exposed (Confidentiality). Tampering = data altered (Integrity). Vandalism = service destroyed (Availability).' },
  { id: 42, l: 'L10', q: 'Masquerading countermeasure?', opts: ['Disable all networking', 'Strong authentication: mutual TLS, signed tokens, MFA', 'Use UDP only', 'Run more antivirus'], correct: 1, why: 'Masquerading = pretending to be someone else. The fix is robust identity verification: mutual TLS, properly-validated signed tokens, and multi-factor authentication.' },

  // L11
  { id: 43, l: 'L11', q: 'ACID stands for:', opts: ['Atomicity, Concurrency, Isolation, Durability', 'Atomicity, Consistency, Isolation, Durability', 'Async, Consistency, Integrity, Distribution', 'Atomic, Constraint, Independent, Deletable'], correct: 1, why: 'Atomicity, Consistency, Isolation, Durability — the four guarantees of reliable transactions.' },
  { id: 44, l: 'L11', q: 'Atomicity guarantees:', opts: ['Fast operations', 'Encrypted data', 'All operations succeed or none take effect', 'Independent execution'], correct: 2, why: 'Atomicity = all-or-nothing. e.g. bank transfer: if the credit fails, the deduction is rolled back. You\'re never charged with no transfer.' },
  { id: 45, l: 'L11', q: 'The mechanism behind atomicity is typically:', opts: ['Replication', 'Write-ahead logging', 'Encryption', 'Threading'], correct: 1, why: 'Write-ahead logging records every change BEFORE applying it. On crash, the log is replayed in reverse to undo incomplete transactions.' },
  { id: 46, l: 'L11', q: 'Consistency in ACID means:', opts: ['Same data on all nodes', 'Transactions move the system from one valid state to another', 'UI design consistency', 'No downtime ever'], correct: 1, why: 'Consistency = enforces rules. e.g. you can\'t transfer £500 from a £200 account because it would create a negative balance — the transaction is rejected.' },
  { id: 47, l: 'L11', q: 'Isolation prevents which problem?', opts: ['Slow queries', 'Concurrent transactions interfering and producing wrong results like double-spend', 'Network outages', 'Disk corruption'], correct: 1, why: 'Without isolation, two simultaneous ATM withdrawals could both read the same balance and both succeed — double-spend. Isolation forces them to take turns.' },
  { id: 48, l: 'L11', q: 'Durability is achieved through:', opts: ['Caching', 'Stable storage and replication across nodes', 'Strong passwords', 'UDP'], correct: 1, why: 'Once committed, data must survive crashes. That means writing to disk (stable storage) and replicating to other nodes so single-machine failures don\'t lose data.' },
  { id: 49, l: 'L11', q: 'Why is a consistent global snapshot hard?', opts: ['CPUs are slow', 'No global clock, messages in transit, no single observer of full system', 'Memory is expensive', 'Networks are encrypted'], correct: 1, why: 'Three reasons: (1) clocks drift across nodes, (2) messages in transit aren\'t at sender or receiver, (3) no single component sees the whole system at once.' },
  { id: 50, l: 'L11', q: 'A distributed deadlock is characterised by:', opts: ['Slow processes', 'High CPU usage', 'Circular wait spanning multiple machines', 'Network errors'], correct: 2, why: 'Each process waits for a resource held by another, forming a cycle that crosses machine boundaries. No node sees the full cycle.' },
  { id: 51, l: 'L11', q: 'Probe-based deadlock detection works by:', opts: ['Asking each node "are you stuck?"', 'Sending probe messages along wait-for chains; cycle confirmed if probe returns to originator', 'Random sampling', 'Watching CPU usage graphs'], correct: 1, why: 'A waiting process sends a probe along its wait-for chain. Each waiting process forwards it. If the probe loops back to the originator, there\'s a cycle.' },
  { id: 52, l: 'L11', q: 'To resolve a distributed deadlock, the system:', opts: ['Restarts everything', 'Waits indefinitely', 'Aborts a victim process in the cycle, releasing its locks', 'Calls an admin'], correct: 2, why: 'The system picks a victim (usually the process with least work done), aborts its transaction, and rolls back its locks. The remaining processes can then proceed.' },
  { id: 53, l: 'L11', q: 'Distributed termination requires:', opts: ['All processes idle', 'No messages in transit', 'Both A and B simultaneously', 'Just one process to finish'], correct: 2, why: 'Both must hold at the same instant. A process can look idle while a message is on its way to it — when it arrives, the process becomes active again.' },
  { id: 54, l: 'L11', q: 'Lamport timestamps are used to:', opts: ['Encrypt messages', 'Order events across distributed nodes without needing physical time', 'Authenticate users', 'Compress data'], correct: 1, why: 'Lamport timestamps are logical clocks — they enforce a "happened-before" ordering of events across nodes without relying on synchronised physical clocks.' },
];

/* ============================================================
   COMPONENT
   ============================================================ */
export default function App() {
  const [mode, setMode] = useState('flashcards'); // flashcards | quiz | browse
  const [filter, setFilter] = useState('all');    // all | mock | L1..L11
  const [showFilter, setShowFilter] = useState(false);

  // ----- Flashcard state -----
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [knownIds, setKnownIds] = useState(new Set());
  const [hideKnown, setHideKnown] = useState(false);

  // ----- Quiz state -----
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizSeed, setQuizSeed] = useState(0);

  // ----- Filter logic -----
  const filterFn = (item) => {
    if (filter === 'all') return true;
    if (filter === 'mock') return MOCK_LECTURES.includes(item.l);
    return item.l === filter;
  };

  const filteredCards = useMemo(() => {
    let arr = FLASHCARDS.filter(filterFn);
    if (hideKnown) arr = arr.filter(c => !knownIds.has(c.id));
    if (shuffleSeed > 0) {
      arr = [...arr].sort(() => Math.random() - 0.5);
    }
    return arr;
  }, [filter, hideKnown, knownIds, shuffleSeed]);

  const filteredQuiz = useMemo(() => {
    let arr = QUIZ.filter(filterFn);
    if (quizSeed > 0) {
      arr = [...arr].sort(() => Math.random() - 0.5);
    }
    return arr;
  }, [filter, quizSeed]);

  // Reset on filter / mode change
  useEffect(() => {
    setCardIdx(0);
    setFlipped(false);
  }, [filter, shuffleSeed, hideKnown]);

  useEffect(() => {
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore({ correct: 0, total: 0 });
    setQuizComplete(false);
  }, [filter, quizSeed, mode]);

  // ----- Card navigation -----
  const card = filteredCards[cardIdx];
  const nextCard = () => {
    setFlipped(false);
    setTimeout(() => setCardIdx(i => Math.min(i + 1, filteredCards.length - 1)), 150);
  };
  const prevCard = () => {
    setFlipped(false);
    setTimeout(() => setCardIdx(i => Math.max(i - 1, 0)), 150);
  };
  const toggleKnown = (id) => {
    setKnownIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // ----- Quiz navigation -----
  const qq = filteredQuiz[quizIdx];
  const handleQuizAnswer = (optIdx) => {
    if (quizSelected !== null) return;
    setQuizSelected(optIdx);
    const isCorrect = optIdx === qq.correct;
    setQuizScore(s => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      total: s.total + 1,
    }));
  };
  const nextQuiz = () => {
    if (quizIdx + 1 >= filteredQuiz.length) {
      setQuizComplete(true);
    } else {
      setQuizIdx(i => i + 1);
      setQuizSelected(null);
    }
  };
  const restartQuiz = () => {
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore({ correct: 0, total: 0 });
    setQuizComplete(false);
    setQuizSeed(s => s + 1);
  };

  const currentLecture = card ? LECTURES[card.l] : null;

  /* =========================================================
     STYLES — editorial academic, warm cream, lecture accents
     ========================================================= */
  const FONT_DISPLAY = "'Fraunces', Georgia, serif";
  const FONT_BODY = "'IBM Plex Sans', system-ui, sans-serif";
  const FONT_MONO = "'IBM Plex Mono', monospace";
  const PAPER = '#f6f1e7';
  const PAPER_DEEP = '#ede4d0';
  const INK = '#15151a';
  const INK_MUTE = '#56535d';
  const LINE = '#dccfb4';

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: PAPER,
        color: INK,
        fontFamily: FONT_BODY,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        .grain::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 3px 3px;
          pointer-events: none;
          opacity: 0.5;
        }
        .flip-container { perspective: 1500px; }
        .flip-card {
          transform-style: preserve-3d;
          transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        .flip-card.flipped { transform: rotateY(180deg); }
        .flip-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .flip-back { transform: rotateY(180deg); }
        .quiz-fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pulse-correct { animation: pulseCorrect 0.5s ease-out; }
        @keyframes pulseCorrect {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
      `}</style>

      {/* ========== HEADER ========== */}
      <header
        className="border-b"
        style={{ borderColor: LINE, background: PAPER }}
      >
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-baseline justify-between flex-wrap gap-2">
            <div>
              <div
                className="text-xs uppercase tracking-[0.25em] mb-1"
                style={{ color: INK_MUTE, fontFamily: FONT_MONO }}
              >
                CIS3415 · Pre-exam revision
              </div>
              <h1
                className="text-3xl md:text-4xl"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  fontVariationSettings: '"SOFT" 50, "WONK" 0',
                }}
              >
                Distributed Systems
              </h1>
            </div>
            <div
              className="text-right text-xs uppercase tracking-widest"
              style={{ color: INK_MUTE, fontFamily: FONT_MONO }}
            >
              <div>{FLASHCARDS.length} cards · {QUIZ.length} questions</div>
              <div className="mt-1" style={{ color: '#9d174d' }}>
                ★ mock-exam tagged
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========== MODE TABS + FILTER ========== */}
      <div
        className="border-b sticky top-0 z-20"
        style={{ borderColor: LINE, background: PAPER }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-1">
            {[
              { id: 'flashcards', label: 'Flashcards', Icon: Layers },
              { id: 'quiz', label: 'Quiz', Icon: Brain },
              { id: 'browse', label: 'Browse', Icon: BookOpen },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setMode(id)}
                className="px-4 py-2 text-sm font-medium transition-all flex items-center gap-2"
                style={{
                  fontFamily: FONT_BODY,
                  background: mode === id ? INK : 'transparent',
                  color: mode === id ? PAPER : INK,
                  borderRadius: '999px',
                  letterSpacing: '0.01em',
                }}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>

          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => setShowFilter(s => !s)}
              className="px-3 py-2 text-sm flex items-center gap-2 border"
              style={{
                fontFamily: FONT_MONO,
                fontSize: '12px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                borderColor: LINE,
                background: PAPER_DEEP,
                color: INK,
                borderRadius: '6px',
              }}
            >
              <Filter size={13} />
              {filter === 'all' && 'All Lectures'}
              {filter === 'mock' && '★ Mock Exam Focus'}
              {filter !== 'all' && filter !== 'mock' && (
                <span>L{LECTURES[filter].num} · {LECTURES[filter].name}</span>
              )}
            </button>

            {showFilter && (
              <div
                className="absolute right-0 mt-2 z-30 border shadow-lg"
                style={{
                  background: PAPER,
                  borderColor: LINE,
                  borderRadius: '8px',
                  minWidth: '270px',
                  maxHeight: '400px',
                  overflow: 'auto',
                }}
              >
                <FilterOption
                  active={filter === 'all'}
                  onClick={() => { setFilter('all'); setShowFilter(false); }}
                  label="All Lectures"
                  count={FLASHCARDS.length}
                />
                <FilterOption
                  active={filter === 'mock'}
                  onClick={() => { setFilter('mock'); setShowFilter(false); }}
                  label="★ Mock Exam Focus"
                  count={FLASHCARDS.filter(c => MOCK_LECTURES.includes(c.l)).length}
                  highlight
                />
                <div style={{ borderTop: `1px solid ${LINE}` }} />
                {Object.entries(LECTURES).map(([key, lec]) => (
                  <FilterOption
                    key={key}
                    active={filter === key}
                    onClick={() => { setFilter(key); setShowFilter(false); }}
                    label={`L${lec.num} · ${lec.name}`}
                    count={FLASHCARDS.filter(c => c.l === key).length}
                    color={lec.color}
                    star={!!lec.mockQ}
                    badge={lec.mockQ}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========== MAIN ========== */}
      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* ======================= FLASHCARDS ======================= */}
        {mode === 'flashcards' && (
          <div>
            {filteredCards.length === 0 ? (
              <EmptyState
                title="No cards in this filter"
                msg={hideKnown ? "You've marked everything as known. Toggle 'Show known' to bring them back." : "Try a different filter."}
              />
            ) : (
              <>
                {/* Top row: counter, lecture badge, controls */}
                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="text-xs uppercase tracking-widest"
                      style={{ fontFamily: FONT_MONO, color: INK_MUTE }}
                    >
                      Card <span style={{ color: INK, fontWeight: 600 }}>{cardIdx + 1}</span> of {filteredCards.length}
                    </div>
                    {currentLecture && (
                      <div
                        className="px-2 py-1 text-xs uppercase tracking-wider flex items-center gap-1.5"
                        style={{
                          background: currentLecture.tint,
                          color: currentLecture.ink,
                          fontFamily: FONT_MONO,
                          borderRadius: '4px',
                          fontWeight: 500,
                        }}
                      >
                        L{currentLecture.num} · {currentLecture.name}
                        {currentLecture.mockQ && (
                          <span style={{ color: currentLecture.color }}>★ {currentLecture.mockQ}</span>
                        )}
                      </div>
                    )}
                    {card?.mockFocus && (
                      <div
                        className="px-2 py-1 text-xs uppercase tracking-wider flex items-center gap-1"
                        style={{
                          background: '#fef3c7',
                          color: '#78350f',
                          fontFamily: FONT_MONO,
                          borderRadius: '4px',
                          fontWeight: 500,
                        }}
                      >
                        <Sparkles size={11} /> Exam-critical
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setHideKnown(h => !h)}
                      className="px-3 py-1.5 text-xs flex items-center gap-1.5 border"
                      style={{
                        fontFamily: FONT_MONO,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        borderColor: LINE,
                        background: hideKnown ? INK : 'transparent',
                        color: hideKnown ? PAPER : INK,
                        borderRadius: '4px',
                      }}
                    >
                      {hideKnown ? <EyeOff size={11}/> : <Eye size={11}/>}
                      {hideKnown ? 'Hidden' : 'Show all'}
                    </button>
                    <button
                      onClick={() => setShuffleSeed(s => s + 1)}
                      className="px-3 py-1.5 text-xs flex items-center gap-1.5 border"
                      style={{
                        fontFamily: FONT_MONO,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        borderColor: LINE,
                        background: 'transparent',
                        color: INK,
                        borderRadius: '4px',
                      }}
                    >
                      <Shuffle size={11} /> Shuffle
                    </button>
                  </div>
                </div>

                {/* The card itself */}
                <div className="flip-container" style={{ height: '420px', marginBottom: '1.5rem' }}>
                  <div
                    className={`flip-card cursor-pointer ${flipped ? 'flipped' : ''}`}
                    onClick={() => setFlipped(f => !f)}
                    style={{ width: '100%', height: '100%' }}
                  >
                    {/* FRONT — Question */}
                    <div
                      className="flip-face flex flex-col p-8 md:p-12 justify-between"
                      style={{
                        background: PAPER_DEEP,
                        border: `2px solid ${currentLecture?.color || INK}`,
                        borderRadius: '14px',
                        boxShadow: '0 12px 32px -12px rgba(20, 20, 25, 0.18)',
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <div
                          className="text-xs uppercase tracking-[0.2em]"
                          style={{ fontFamily: FONT_MONO, color: currentLecture?.color }}
                        >
                          Question
                        </div>
                        <div
                          style={{
                            fontFamily: FONT_DISPLAY,
                            fontSize: '64px',
                            lineHeight: 1,
                            color: currentLecture?.color,
                            opacity: 0.18,
                            fontWeight: 700,
                          }}
                        >
                          Q
                        </div>
                      </div>
                      <div
                        className="text-2xl md:text-3xl"
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontWeight: 500,
                          letterSpacing: '-0.01em',
                          lineHeight: 1.25,
                          color: INK,
                        }}
                      >
                        {card?.q}
                      </div>
                      <div
                        className="text-xs uppercase tracking-widest flex items-center gap-2"
                        style={{ fontFamily: FONT_MONO, color: INK_MUTE }}
                      >
                        <RotateCw size={12} />
                        Tap to reveal answer
                      </div>
                    </div>

                    {/* BACK — Answer */}
                    <div
                      className="flip-face flip-back flex flex-col p-8 md:p-12 justify-between"
                      style={{
                        background: currentLecture?.tint || PAPER_DEEP,
                        border: `2px solid ${currentLecture?.color || INK}`,
                        borderRadius: '14px',
                        boxShadow: '0 12px 32px -12px rgba(20, 20, 25, 0.18)',
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <div
                          className="text-xs uppercase tracking-[0.2em]"
                          style={{ fontFamily: FONT_MONO, color: currentLecture?.color }}
                        >
                          Answer
                        </div>
                        <div
                          style={{
                            fontFamily: FONT_DISPLAY,
                            fontSize: '64px',
                            lineHeight: 1,
                            color: currentLecture?.color,
                            opacity: 0.22,
                            fontWeight: 700,
                          }}
                        >
                          A
                        </div>
                      </div>
                      <div
                        className="text-lg md:text-xl"
                        style={{
                          fontFamily: FONT_BODY,
                          fontWeight: 400,
                          lineHeight: 1.55,
                          color: currentLecture?.ink || INK,
                        }}
                      >
                        {card?.a}
                      </div>
                      <div
                        className="text-xs uppercase tracking-widest flex items-center gap-2"
                        style={{ fontFamily: FONT_MONO, color: currentLecture?.ink, opacity: 0.6 }}
                      >
                        <RotateCw size={12} />
                        Tap to flip back
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom controls */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <button
                    onClick={prevCard}
                    disabled={cardIdx === 0}
                    className="flex items-center gap-2 px-5 py-3"
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 500,
                      background: cardIdx === 0 ? 'transparent' : INK,
                      color: cardIdx === 0 ? INK_MUTE : PAPER,
                      borderRadius: '999px',
                      opacity: cardIdx === 0 ? 0.4 : 1,
                      border: cardIdx === 0 ? `1px solid ${LINE}` : 'none',
                    }}
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>

                  <button
                    onClick={() => card && toggleKnown(card.id)}
                    className="px-5 py-3 flex items-center gap-2"
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      background: knownIds.has(card?.id) ? '#16a34a' : 'transparent',
                      color: knownIds.has(card?.id) ? PAPER : INK,
                      border: `1px solid ${knownIds.has(card?.id) ? '#16a34a' : LINE}`,
                      borderRadius: '999px',
                    }}
                  >
                    {knownIds.has(card?.id) ? <CheckCircle2 size={14} /> : <Target size={14} />}
                    {knownIds.has(card?.id) ? 'Known' : 'Mark as known'}
                  </button>

                  <button
                    onClick={nextCard}
                    disabled={cardIdx >= filteredCards.length - 1}
                    className="flex items-center gap-2 px-5 py-3"
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 500,
                      background: cardIdx >= filteredCards.length - 1 ? 'transparent' : INK,
                      color: cardIdx >= filteredCards.length - 1 ? INK_MUTE : PAPER,
                      borderRadius: '999px',
                      opacity: cardIdx >= filteredCards.length - 1 ? 0.4 : 1,
                      border: cardIdx >= filteredCards.length - 1 ? `1px solid ${LINE}` : 'none',
                    }}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>

                {/* Progress */}
                <div className="mt-6">
                  <div style={{ height: '3px', background: PAPER_DEEP, borderRadius: '2px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${((cardIdx + 1) / filteredCards.length) * 100}%`,
                        background: currentLecture?.color || INK,
                        transition: 'width 0.3s ease-out',
                      }}
                    />
                  </div>
                  <div
                    className="mt-2 flex justify-between text-xs"
                    style={{ fontFamily: FONT_MONO, color: INK_MUTE, letterSpacing: '0.05em' }}
                  >
                    <span>{knownIds.size} marked known</span>
                    <span>{Math.round(((cardIdx + 1) / filteredCards.length) * 100)}% through deck</span>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ======================= QUIZ ======================= */}
        {mode === 'quiz' && (
          <div>
            {filteredQuiz.length === 0 ? (
              <EmptyState title="No quiz questions in this filter" msg="Try a different filter." />
            ) : quizComplete ? (
              <QuizResults
                score={quizScore}
                onRestart={restartQuiz}
                FONT_DISPLAY={FONT_DISPLAY}
                FONT_BODY={FONT_BODY}
                FONT_MONO={FONT_MONO}
                INK={INK}
                INK_MUTE={INK_MUTE}
                PAPER={PAPER}
                PAPER_DEEP={PAPER_DEEP}
              />
            ) : qq && (
              <div>
                {/* Quiz header */}
                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="text-xs uppercase tracking-widest"
                      style={{ fontFamily: FONT_MONO, color: INK_MUTE }}
                    >
                      Question <span style={{ color: INK, fontWeight: 600 }}>{quizIdx + 1}</span> of {filteredQuiz.length}
                    </div>
                    <div
                      className="px-2 py-1 text-xs uppercase tracking-wider flex items-center gap-1.5"
                      style={{
                        background: LECTURES[qq.l].tint,
                        color: LECTURES[qq.l].ink,
                        fontFamily: FONT_MONO,
                        borderRadius: '4px',
                        fontWeight: 500,
                      }}
                    >
                      L{LECTURES[qq.l].num} · {LECTURES[qq.l].name}
                      {LECTURES[qq.l].mockQ && (
                        <span style={{ color: LECTURES[qq.l].color }}>★ {LECTURES[qq.l].mockQ}</span>
                      )}
                    </div>
                  </div>

                  <div
                    className="text-xs uppercase tracking-widest flex items-center gap-2"
                    style={{ fontFamily: FONT_MONO, color: INK_MUTE }}
                  >
                    Score: <span style={{ color: '#16a34a', fontWeight: 600 }}>{quizScore.correct}</span>
                    <span style={{ color: INK_MUTE }}>/</span>
                    <span style={{ color: INK }}>{quizScore.total}</span>
                  </div>
                </div>

                {/* Question */}
                <div
                  className="quiz-fade-in p-8 mb-6"
                  key={qq.id}
                  style={{
                    background: PAPER_DEEP,
                    border: `2px solid ${LECTURES[qq.l].color}`,
                    borderRadius: '14px',
                  }}
                >
                  <div
                    className="text-xl md:text-2xl"
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 500,
                      lineHeight: 1.35,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {qq.q}
                  </div>
                </div>

                {/* Options */}
                <div className="grid gap-3 mb-6">
                  {qq.opts.map((opt, idx) => {
                    const isSelected = quizSelected === idx;
                    const isCorrect = idx === qq.correct;
                    const showResult = quizSelected !== null;

                    let bg = 'transparent';
                    let border = LINE;
                    let color = INK;
                    let icon = null;

                    if (showResult) {
                      if (isCorrect) {
                        bg = '#dcfce7';
                        border = '#16a34a';
                        color = '#14532d';
                        icon = <CheckCircle2 size={18} style={{ color: '#16a34a' }} />;
                      } else if (isSelected && !isCorrect) {
                        bg = '#fee2e2';
                        border = '#dc2626';
                        color = '#7f1d1d';
                        icon = <XCircle size={18} style={{ color: '#dc2626' }} />;
                      }
                    } else if (isSelected) {
                      bg = INK;
                      color = PAPER;
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        disabled={showResult}
                        className="text-left p-4 flex items-center gap-3 transition-all"
                        style={{
                          background: bg,
                          border: `1.5px solid ${border}`,
                          color,
                          borderRadius: '8px',
                          cursor: showResult ? 'default' : 'pointer',
                          fontFamily: FONT_BODY,
                        }}
                      >
                        <div
                          className="flex-shrink-0 w-8 h-8 flex items-center justify-center"
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: '13px',
                            fontWeight: 600,
                            background: showResult && isCorrect ? '#16a34a' :
                                       showResult && isSelected && !isCorrect ? '#dc2626' :
                                       isSelected ? PAPER : PAPER_DEEP,
                            color: showResult && (isCorrect || isSelected) ? 'white' :
                                   isSelected ? INK : INK,
                            borderRadius: '6px',
                          }}
                        >
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span className="flex-1">{opt}</span>
                        {icon}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation + Next */}
                {quizSelected !== null && (
                  <div className="quiz-fade-in">
                    <div
                      className="p-5 mb-4 flex gap-3"
                      style={{
                        background: quizSelected === qq.correct ? '#f0fdf4' : '#fef3c7',
                        border: `1px solid ${quizSelected === qq.correct ? '#86efac' : '#fcd34d'}`,
                        borderRadius: '8px',
                      }}
                    >
                      <Zap size={18} style={{ color: quizSelected === qq.correct ? '#16a34a' : '#b45309', flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div
                          className="text-xs uppercase tracking-widest mb-1"
                          style={{ fontFamily: FONT_MONO, color: quizSelected === qq.correct ? '#14532d' : '#78350f', fontWeight: 600 }}
                        >
                          {quizSelected === qq.correct ? 'Correct' : 'Not quite'}
                        </div>
                        <div style={{ fontFamily: FONT_BODY, fontSize: '14px', lineHeight: 1.55, color: '#1c1917' }}>
                          {qq.why}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={nextQuiz}
                      className="w-full py-3 flex items-center justify-center gap-2"
                      style={{
                        background: INK,
                        color: PAPER,
                        fontFamily: FONT_BODY,
                        fontWeight: 600,
                        borderRadius: '999px',
                      }}
                    >
                      {quizIdx + 1 >= filteredQuiz.length ? 'See results' : 'Next question'}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* Progress */}
                <div className="mt-6">
                  <div style={{ height: '3px', background: PAPER_DEEP, borderRadius: '2px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${((quizIdx + 1) / filteredQuiz.length) * 100}%`,
                        background: LECTURES[qq.l].color,
                        transition: 'width 0.3s ease-out',
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================= BROWSE ======================= */}
        {mode === 'browse' && (
          <div>
            <div
              className="text-sm mb-6"
              style={{ fontFamily: FONT_BODY, color: INK_MUTE }}
            >
              <span style={{ fontFamily: FONT_MONO, color: INK }}>{filteredCards.length}</span> flashcards
              · <span style={{ fontFamily: FONT_MONO, color: INK }}>{filteredQuiz.length}</span> quiz questions
              in this view.
            </div>

            <h2
              className="mb-4 text-xl"
              style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, letterSpacing: '-0.01em' }}
            >
              Flashcards
            </h2>
            <div className="grid gap-3 mb-10">
              {filteredCards.map((c, idx) => (
                <BrowseCard key={c.id} card={c} idx={idx} FONT_BODY={FONT_BODY} FONT_MONO={FONT_MONO} INK={INK} INK_MUTE={INK_MUTE} PAPER={PAPER_DEEP} />
              ))}
            </div>

            <h2
              className="mb-4 text-xl"
              style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, letterSpacing: '-0.01em' }}
            >
              Quiz Questions
            </h2>
            <div className="grid gap-3">
              {filteredQuiz.map((q, idx) => (
                <BrowseQuiz key={q.id} quiz={q} idx={idx} FONT_BODY={FONT_BODY} FONT_MONO={FONT_MONO} INK={INK} INK_MUTE={INK_MUTE} PAPER={PAPER_DEEP} />
              ))}
            </div>
          </div>
        )}

      </main>

      {/* ========== FOOTER ========== */}
      <footer
        className="border-t mt-12"
        style={{ borderColor: LINE }}
      >
        <div
          className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center flex-wrap gap-2 text-xs uppercase tracking-widest"
          style={{ fontFamily: FONT_MONO, color: INK_MUTE }}
        >
          <span>Mock-exam priority: L1 Q1 · L4 Q2 · L11 Q3 · L10 Q4</span>
          <span>Tap any card · Flip · Repeat</span>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================
   SUB-COMPONENTS
   ============================================================ */
function FilterOption({ active, onClick, label, count, color, star, badge, highlight }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors"
      style={{
        background: active ? '#15151a' : 'transparent',
        color: active ? '#f6f1e7' : '#15151a',
        fontFamily: "'IBM Plex Sans', sans-serif",
        fontSize: '13px',
        fontWeight: 500,
      }}
    >
      <span className="flex items-center gap-2">
        {color && (
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              background: color,
              display: 'inline-block',
            }}
          />
        )}
        <span style={{ color: highlight && !active ? '#9d174d' : 'inherit', fontWeight: highlight ? 600 : 500 }}>
          {label}
        </span>
        {star && !color && (
          <span style={{ color: active ? '#fbbf24' : '#9d174d', fontSize: '11px' }}>★ {badge}</span>
        )}
      </span>
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '11px',
          color: active ? 'rgba(246,241,231,0.6)' : '#56535d',
        }}
      >
        {count}
      </span>
    </button>
  );
}

function EmptyState({ title, msg }) {
  return (
    <div
      className="text-center py-16"
      style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
    >
      <div className="text-5xl mb-4">·</div>
      <div className="text-lg font-semibold mb-2">{title}</div>
      <div className="text-sm" style={{ color: '#56535d' }}>{msg}</div>
    </div>
  );
}

function QuizResults({ score, onRestart, FONT_DISPLAY, FONT_BODY, FONT_MONO, INK, INK_MUTE, PAPER, PAPER_DEEP }) {
  const pct = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;
  let verdict = '';
  let color = '';
  let badge = '';

  if (pct >= 90) { verdict = 'Outstanding'; color = '#16a34a'; badge = 'First Class territory'; }
  else if (pct >= 75) { verdict = 'Strong'; color = '#0d9488'; badge = 'On track'; }
  else if (pct >= 60) { verdict = 'Solid'; color = '#ea580c'; badge = 'Some gaps to close'; }
  else { verdict = 'Needs work'; color = '#dc2626'; badge = 'Re-read the lecture notes'; }

  return (
    <div className="quiz-fade-in text-center py-10">
      <div
        className="inline-block mb-6"
        style={{ fontFamily: FONT_MONO, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.2em', color: INK_MUTE }}
      >
        Quiz complete
      </div>

      <div
        className="mb-2"
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: '96px',
          fontWeight: 700,
          color,
          lineHeight: 1,
          letterSpacing: '-0.04em',
        }}
      >
        {pct}<span style={{ fontSize: '40px', opacity: 0.6 }}>%</span>
      </div>

      <div
        className="mb-1"
        style={{ fontFamily: FONT_DISPLAY, fontSize: '32px', fontWeight: 600, color: INK }}
      >
        {verdict}
      </div>

      <div
        className="mb-8"
        style={{ fontFamily: FONT_BODY, color: INK_MUTE }}
      >
        <span style={{ color: INK, fontWeight: 600 }}>{score.correct}</span> correct out of <span style={{ color: INK, fontWeight: 600 }}>{score.total}</span> · {badge}
      </div>

      <button
        onClick={onRestart}
        className="px-6 py-3 inline-flex items-center gap-2"
        style={{
          background: INK,
          color: PAPER,
          fontFamily: FONT_BODY,
          fontWeight: 600,
          borderRadius: '999px',
        }}
      >
        <RefreshCw size={16} /> Restart quiz
      </button>
    </div>
  );
}

function BrowseCard({ card, idx, FONT_BODY, FONT_MONO, INK, INK_MUTE, PAPER }) {
  const [open, setOpen] = useState(false);
  const lec = LECTURES[card.l];
  return (
    <div
      style={{
        background: PAPER,
        border: `1px solid ${lec.color}30`,
        borderLeft: `4px solid ${lec.color}`,
        borderRadius: '6px',
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left p-4 flex items-start gap-3"
      >
        <div
          className="text-xs"
          style={{
            fontFamily: FONT_MONO,
            color: INK_MUTE,
            minWidth: '30px',
            paddingTop: '2px',
          }}
        >
          {String(idx + 1).padStart(3, '0')}
        </div>
        <div className="flex-1">
          <div
            className="text-xs uppercase tracking-wider mb-1.5 flex items-center gap-2"
            style={{ fontFamily: FONT_MONO, color: lec.ink, fontWeight: 600 }}
          >
            L{lec.num} · {lec.name}
            {lec.mockQ && <span style={{ color: lec.color }}>★ {lec.mockQ}</span>}
            {card.mockFocus && (
              <span style={{ color: '#b45309', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Sparkles size={9} /> exam-critical
              </span>
            )}
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 500,
              fontSize: '15px',
              color: INK,
              lineHeight: 1.4,
            }}
          >
            {card.q}
          </div>
          {open && (
            <div
              className="mt-3 pt-3"
              style={{
                fontFamily: FONT_BODY,
                fontSize: '14px',
                color: INK_MUTE,
                lineHeight: 1.55,
                borderTop: `1px dashed ${lec.color}40`,
              }}
            >
              {card.a}
            </div>
          )}
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: '11px',
            color: lec.color,
            transform: open ? 'rotate(90deg)' : 'rotate(0)',
            transition: 'transform 0.2s',
          }}
        >
          ▸
        </div>
      </button>
    </div>
  );
}

function BrowseQuiz({ quiz, idx, FONT_BODY, FONT_MONO, INK, INK_MUTE, PAPER }) {
  const [open, setOpen] = useState(false);
  const lec = LECTURES[quiz.l];
  return (
    <div
      style={{
        background: PAPER,
        border: `1px solid ${lec.color}30`,
        borderLeft: `4px solid ${lec.color}`,
        borderRadius: '6px',
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left p-4 flex items-start gap-3"
      >
        <div
          className="text-xs"
          style={{
            fontFamily: FONT_MONO,
            color: INK_MUTE,
            minWidth: '30px',
            paddingTop: '2px',
          }}
        >
          {String(idx + 1).padStart(3, '0')}
        </div>
        <div className="flex-1">
          <div
            className="text-xs uppercase tracking-wider mb-1.5 flex items-center gap-2"
            style={{ fontFamily: FONT_MONO, color: lec.ink, fontWeight: 600 }}
          >
            L{lec.num} · {lec.name}
            {lec.mockQ && <span style={{ color: lec.color }}>★ {lec.mockQ}</span>}
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 500,
              fontSize: '15px',
              color: INK,
              lineHeight: 1.4,
            }}
          >
            {quiz.q}
          </div>
          {open && (
            <div className="mt-3 pt-3" style={{ borderTop: `1px dashed ${lec.color}40` }}>
              {quiz.opts.map((opt, i) => (
                <div
                  key={i}
                  className="py-1.5 flex gap-2 items-start"
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: '13px',
                    color: i === quiz.correct ? '#16a34a' : INK_MUTE,
                    fontWeight: i === quiz.correct ? 600 : 400,
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, fontSize: '11px', minWidth: '18px' }}>{String.fromCharCode(65 + i)}.</span>
                  <span>{opt}</span>
                  {i === quiz.correct && <CheckCircle2 size={14} style={{ color: '#16a34a', flexShrink: 0, marginTop: 2 }}/>}
                </div>
              ))}
              <div
                className="mt-2 pt-2 text-xs italic"
                style={{
                  fontFamily: FONT_BODY,
                  color: INK_MUTE,
                  lineHeight: 1.55,
                  borderTop: `1px dashed ${lec.color}30`,
                }}
              >
                {quiz.why}
              </div>
            </div>
          )}
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: '11px',
            color: lec.color,
            transform: open ? 'rotate(90deg)' : 'rotate(0)',
            transition: 'transform 0.2s',
          }}
        >
          ▸
        </div>
      </button>
    </div>
  );
}