# 📲 Push Notification System

A full-stack push notification system built with **React Native, Node.js, Express.js, MongoDB, Redis, BullMQ, and Firebase Cloud Messaging (FCM)**.

The system supports user authentication, multi-device FCM token management, asynchronous notification processing, background workers, notification history, and notification delivery status tracking.

---

## 🚀 Overview

This project demonstrates a production-style asynchronous notification architecture where notification requests are processed through a **Redis-backed BullMQ queue** instead of being sent synchronously from the API.

The system consists of:

- 📱 **React Native mobile application**
- ⚙️ **Node.js + Express backend**
- 🗄️ **MongoDB for persistent storage**
- ⚡ **Redis for queue management**
- 🔄 **BullMQ for asynchronous job processing**
- 🔥 **Firebase Cloud Messaging for push notification delivery**
- 🔐 **JWT-based authentication**

---

## 🏗️ Architecture

```text
                    ┌───────────────────────┐
                    │   React Native App    │
                    │                       │
                    │ Login / Register      │
                    │ FCM Token             │
                    │ Notification Center    │
                    └───────────┬───────────┘
                                │
                         REST API + JWT
                                │
                                ▼
                    ┌───────────────────────┐
                    │    Node.js / Express  │
                    │                       │
                    │ Auth APIs             │
                    │ Device APIs           │
                    │ Notification APIs     │
                    └───────┬───────┬───────┘
                            │       │
                 ┌──────────┘       └─────────────┐
                 ▼                                ▼
        ┌─────────────────┐              ┌─────────────────┐
        │    MongoDB      │              │      Redis      │
        │                 │              │                 │
        │ Users           │              │ BullMQ Queue    │
        │ Devices         │              │                 │
        │ Notifications   │              └────────┬────────┘
        └─────────────────┘                       │
                                                  ▼
                                        ┌──────────────────┐
                                        │   BullMQ Worker  │
                                        │                  │
                                        │ Fetch Devices    │
                                        │ Send via FCM     │
                                        │ Update Status    │
                                        └────────┬─────────┘
                                                 │
                                                 ▼
                                        ┌──────────────────┐
                                        │ Firebase Cloud   │
                                        │ Messaging (FCM)  │
                                        └────────┬─────────┘
                                                 │
                                                 ▼
                                            📱 Device
