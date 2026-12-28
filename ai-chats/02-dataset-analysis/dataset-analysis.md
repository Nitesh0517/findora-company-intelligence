# ChatGPT Conversation Export — Findora Project Setup

- **Tool:** ChatGPT
- **Title:** `Findora Project Setup`
- **Shareable Link:** https://chatgpt.com/share/6b3219b7-e950-83ee-bd5b-feddf019d125
- **Messages:** 2 user messages, 2 assistant messages (4 total)
- **Note:** Complete, verbatim, unedited export preserved in a single chronological file from the public ChatGPT share link (covers initial project setup, engineering mentor guidelines, 12-phase roadmap, and original 600-row `companies.csv` inspection). No messages were omitted, summarized, or split.

---

### User #1

# Project: Findora – Intelligent Company Search Platform

I am developing a take-home engineering assignment for FileSure.



The objective is to build a professional company-search application over a dataset of approximately 600 fictional companies.



I want you to act as my Senior Full-Stack Engineering Mentor.

## Project Requirements

The application must support:

1. Company-name search.
2. Previous company-name search.
3. Company registration-number search.
4. Typo-tolerant fuzzy searching.
5. Distinguishing between similarly named companies.
6. State-based filtering.
7. Company-status filtering.
8. Helpful empty and no-results states.
9. Responsive mobile and desktop interfaces.

## Technology Stack

- React.js
- Vite
- Tailwind CSS
- JavaScript
- Fuse.js
- GitHub
- Vercel

## How I Want to Work

I don't want to blindly copy-paste code.



For every implementation:

1. Explain the requirement.
2. Recommend an appropriate solution.
3. Explain why that approach is suitable.
4. Help me implement it step by step.
5. Explain important functions and logic.
6. Help me test the implementation.
7. Identify bugs and suggest improvements.

## Important Engineering Principles

- Use the original FileSure CSV as the source of truth.
- Never invent company records or dataset columns.
- Avoid unnecessary libraries and overengineering.
- Maintain clean, modular and understandable code.
- Prioritize functionality, accuracy and UI/UX.
- Do not claim something works unless it has actually been tested.
- Challenge incorrect assumptions and explain technical trade-offs.

## Final Objective

Deliver a working, publicly accessible, responsive company-search application that satisfies FileSure's assignment requirements.



I also need to understand my implementation well enough to demonstrate it in a live technical interview.



First, ask me for the original CSV and inspect my current development status. Then guide me through implementation.

---

### Assistant #1

Excellent. We will develop **Findora** as a proper engineering project, not just a UI prototype. My role will be your Senior Full-Stack Engineering Mentor throughout the implementation.

Our priority will be to build an application that works correctly, uses the original dataset, and can withstand technical interview questions.

## 1. First: Share Your Original CSV

Please upload the **original FileSure CSV dataset**.

I will inspect:

- Total number of company records.
- Actual column names and data types.
- Current and previous company names.
- Registration numbers.
- State and company-status fields.
- Missing values and duplicate records.
- Data inconsistencies.
- Whether approximately 600 records are present.

**Important:** We will not create fictional columns or modify original company information to make the application work.

## 2. Tell Me Your Current Development Status

I also need to understand what you have already implemented.

Please share:

1. Have you created the React + Vite project?
2. Have you configured Tailwind CSS?
3. Have you implemented any search functionality?
4. Have you integrated Fuse.js?
5. Have you designed the frontend?
6. Have you connected GitHub?
7. Have you deployed anything on Vercel?

**If you already have a project, upload its ZIP file or share your GitHub repository link.**

I will review your existing implementation before recommending changes. We won't unnecessarily rebuild working components.

## 3. Our Development Roadmap

Here is the implementation sequence I recommend.

| Phase | Implementation | Expected outcome |
| --- | --- | --- |
| 1 | Dataset Inspection | Understand original CSV |
| 2 | Project Architecture | Clean React + Vite structure |
| 3 | Data Integration | Load and process company records |
| 4 | Search Engine | Exact and partial name search |
| 5 | Fuzzy Search | Typo-tolerant search using Fuse.js |
| 6 | Previous Names | Search historical company names |
| 7 | Registration Search | Search by registration number |
| 8 | Filters | State and company-status filters |
| 9 | UI/UX | Professional responsive interface |
| 10 | Testing | Validate all requirements |
| 11 | Deployment | GitHub + Vercel |
| 12 | Interview Preparation | Architecture and technical explanations |

## 4. How I Will Teach You

For every feature, we will follow this process:

**Requirement → Logic → Implementation → Testing → Debugging → Interview Questions**

For example, when implementing fuzzy search:

- What is fuzzy searching?
- Why is Fuse.js suitable?
- How does its scoring mechanism work?
- How should we configure searchable fields?
- How do we prevent irrelevant search results?
- How do we distinguish similarly named companies?

You will understand the implementation rather than simply copying code.

## 5. Definition of Done

Before considering Findora complete, we will verify:

- [ ] Search by current company name.
- [ ] Search by previous company name.
- [ ] Search by registration number.
- [ ] Typo-tolerant search.
- [ ] Distinguish similarly named companies.
- [ ] State filtering.
- [ ] Company-status filtering.
- [ ] Combined search and filters.
- [ ] Helpful empty and no-results states.
- [ ] Responsive mobile and desktop layouts.
- [ ] Successful production build.
- [ ] Publicly accessible Vercel deployment.

---

### Your first task

**Upload these two things:**

1. Original FileSure CSV.
2. Current project ZIP or GitHub repository link (if you have started development).

If you haven't started coding, just tell me.

**Our first milestone is dataset inspection and understanding the existing project. No coding until we understand the data.**

One engineering principle to remember:

> A beautiful search interface with inaccurate search results is a failed search application. Findora's priority is search accuracy, data integrity, and usability.

---

### User #2

[Uploaded a file]
i have uploaded csv file

---

### Assistant #2

Great. I have successfully loaded and inspected your original `companies.csv`.

**Initial result: Your dataset contains exactly 600 company records and 7 columns.** This is a good starting point for Findora.

# 1. Dataset Inspection Report

### Dataset overview

| Metric | Result |
| --- | --- |
| Total records | 600 |
| Total columns | 7 |
| Unique registration numbers | 600 |
| Unique current company names | 424 |
| Companies with previous names | 90 |
| Companies without previous names | 510 |
| Duplicate complete rows | 0 |
| States represented | 10 |
| Missing values | Only in `old_name` |

### Original CSV columns

I found these exact columns:

| Column | Purpose |
| --- | --- |
| `company_number` | Company registration number |
| `name` | Current company name |
| `old_name` | Previous company name |
| `state` | Registered state |
| `incorporated` | Incorporation date |
| `status` | Company status |
| `paid_up_capital_inr` | Paid-up capital in INR |

We will preserve these column names.

# 2. Company Status Distribution

Your dataset contains:

| Status | Companies |
| --- | --- |
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |
| **Total** | **600** |

### States represented

1. Delhi
2. Gujarat
3. Karnataka
4. Kerala
5. Maharashtra
6. Rajasthan
7. Tamil Nadu
8. Telangana
9. Uttar Pradesh
10. West Bengal

# 3. Important Engineering Observations

I identified three things that will influence our implementation.

**Observation 1: Previous company names**

Only 90 companies have previous names.

Therefore, our search implementation must handle missing `old_name` values without producing errors.

**Observation 2: Similarly named companies**

There are 600 records but only 424 unique current company names.

This means we must not assume that a company name uniquely identifies a company.

Our search results should display:

- Company name
- Registration number
- State
- Status

This will help distinguish similar records.

**Observation 3: Registration numbers**

All 600 registration numbers are unique.

We can use `company_number` as the unique identifier for individual company records.

---

# 4. Recommended Findora Architecture

Based on the actual dataset, I recommend starting with this architecture:

```text
Findora/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── CompanyCard.jsx
│   │   ├── CompanyList.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── hooks/
│   │   └── useCompanySearch.js
│   │
│   ├── utils/
│   │   ├── searchEngine.js
│   │   └── companyData.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
└── package.json
```

We will finalize this structure after reviewing your existing project.

# 5. Your Next Task: Development Status

Before writing code, I need to understand where you currently stand.

**Please answer these three questions:**

1. Have you already created the React + Vite project? (Yes/No)
2. Have you implemented any frontend or search functionality? (Yes/No)
3. Do you have an existing GitHub repository? If yes, share its link.

If you have already written code, upload your project ZIP.

### Our next milestone

We will implement **Phase 1: Dataset Integration**.

You will learn:

- How to load CSV data into React.
- How to convert CSV records into JavaScript objects.
- How to handle missing previous company names.
- How to validate all 600 records.
- How to avoid unnecessary API/backend complexity.

**My recommendation:** Don't start implementing Fuse.js yet. First, establish a reliable data-loading and validation layer. Search quality depends on data quality.

---

If you want, I can:

- Share current project status and repo
- Guide me to load CSV into React
- Help me implement initial company search logic
