# ChatGPT Conversation Export — Assignment Completion Plan

- **Tool:** ChatGPT
- **Title:** `Assignment Completion Plan`
- **Shareable Link:** https://chatgpt.com/share/6b3219ab-e99c-83ee-ae09-99423abc5f83
- **Messages:** 15 user messages, 15 assistant messages (30 total)
- **Note:** Complete, verbatim, unedited export preserved in a single chronological file from the public ChatGPT share link (primary phase: project planning & execution steering; also covers dataset verification, frontend review, search audit steering, testing/deployment, and AI-chat documentation). No messages were omitted, summarized, or split.

---

### User #1
[Attachments: 5 uploaded images (`alt="Uploaded an image"`)]
I want to complete this assignment before deadline and according to theirs rules and regulations want to complete

### Assistant #1
Worked for 14s
We can complete this FileSure assignment systematically before the deadline. I'll guide you from project setup to deployment, testing, AI-chat submission, and the final video.
First, understand one important thing: FileSure is not just evaluating whether your search page works. They are evaluating how you use AI, how you make engineering decisions, and whether you genuinely understand the code you build.
Assignment: FileSure – Company Search
Deadline: 29 December 2026
11:59 PM IST
~3 days 11 hours
Your deliverables
Working, publicly accessible company-search website.
Public GitHub repository containing all source code.
Full, unedited AI chat history (up to 10 links), plus Markdown exports in ai-chats/.
5–10 minute project demonstration video.
Completed submission form with all four requirements.
1. Exact features we must build
The assignment requires a company-search application over approximately 600 fictional companies.
Feature
What we need to implement
Smart search
Search by company name
Old names
Find companies using previous names
Company number
Search by registration/company number
Typo tolerance
Handle misspellings
Similar companies
Show enough information to distinguish similar names
State filter
Filter companies by state
Status filter
Filter by company status
Empty results
Explain that no match was found and suggest what to try
Responsive UI
Excellent mobile and desktop experience
Recommended technology stack
I recommend using:
React.js + Vite
Tailwind CSS
Fuse.js for fuzzy searching and typo tolerance
Lucide React for icons
Vercel for deployment
GitHub for public source code
We should avoid adding a backend unnecessarily. This assignment can be implemented as a fast client-side search application if the provided CSV contains all required information.
2. Our execution plan
We'll work in four phases.
26 December – Dataset and architecture
Download and inspect the original CSV.
Understand all columns and data formats.
Identify company names, old names, states, statuses and numbers.
Set up React + Vite.
Design the search architecture.
27 December – Build the application
Implement search and fuzzy matching.
Implement state and status filters.
Create company result cards.
Handle similar names and empty results.
Build responsive mobile and desktop UI.
28 December – Testing and deployment
Test spelling mistakes and old company names.
Test company-number searches.
Test empty, invalid and long inputs.
Push the complete project to public GitHub.
Deploy using Vercel.
29 December – Submission
Verify all public links.
Organize complete AI conversation exports in ai-chats/.
Record the demonstration video.
Complete the submission form.
Submit well before 11:59 PM.
3. Important: FileSure's AI usage rules
This is particularly important. Their instructions explicitly require:
Every AI conversation used for the assignment must be submitted unedited.
Save conversations as Markdown (.md) files inside an ai-chats folder in your GitHub repository.
Share AI conversation links (up to 10).
Do not ask AI to rewrite or manufacture your conversation history.
The video must show your actual screen, face and voice.
Explain the project in your own words. Do not read an AI-generated script.
We will maintain this structure:
text
company-search/
│
├── public/
│   └── company-data.csv
│
├── src/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   └── index.css
│
├── ai-chats/
│   ├── 01-project-planning.md
│   ├── 02-search-implementation.md
│   ├── 03-ui-development.md
│   ├── 04-testing-and-debugging.md
│   └── 05-final-review.md
│
├── README.md
├── package.json
└── index.html
The filenames are an organizational suggestion; the actual chat exports must remain complete and unedited.
4. How I will mentor you during development
I don't want you to just copy-paste code and submit it.
For every major feature, we'll follow this process:
Understand the requirement.
Decide the implementation approach.
Write the code step by step.
Understand why the code works.
Test it with real dataset examples.
Record important AI decisions and debugging conversations.
We'll also prepare for FileSure's next 30-minute live round, where they may ask you to modify your application using AI tools while explaining your decisions.
5. Start here – First task
Task 1 – Required before coding
On the FileSure assignment page, click Download the company list (CSV).
Then upload that original CSV file here.
I need the actual dataset before designing the search algorithm. I don't want to assume column names, invent company records, or build functionality that doesn't match their data.
One question: Have you already started coding this assignment, or are we starting completely from zero?
We'll treat this as a priority until submission. Your GATE preparation can continue separately, but don't let other hackathon ideas distract you during these three days.

### User #2
Before we start, I want to ask, I will have to submit AI chat. Can you give me a format that in all phase, what can I ask? How can I ask in ChatGPT, in new chat? Because the chat in first, in my own prompt, own chat, this is not professional, look like professional. So can you give me a full prompt for all phases? Because that I will have to submit this AI chat

### Assistant #2
Absolutely. I recommend creating a professional, phase-wise AI development workflow for your FileSure assignment.
You can use separate ChatGPT conversations for each development phase. This will make your work easier to organize and demonstrate how you used AI throughout the engineering process.
However, one important rule: FileSure explicitly asks for complete, unedited AI conversations. So we can make your prompts professional from the beginning, but we must not edit, rewrite, or manufacture conversations afterward. Also include this current conversation if it contributed to your assignment.
1. Recommended AI conversation structure
I recommend six dedicated conversations. Keep each conversation focused on one engineering objective.
01
Project Understanding & Planning
Requirements, scope, architecture and technology selection.
Phase 1
02
Dataset Analysis & Search Strategy
CSV inspection, schema, data quality and fuzzy-search logic.
Phase 2
03
UI/UX & Frontend Development
Professional interface, components and responsive design.
Phase 3
04
Search Implementation & Integration
Name, previous-name, registration-number search and filters.
Phase 4
05
Testing, Debugging & Optimization
Edge cases, typo matching, performance and bug fixes.
Phase 5
06
Deployment & Final Submission Review
GitHub, Vercel, documentation, AI chat exports and submission checklist.
Phase 6
Use one main conversation for each phase. If you need additional debugging conversations, include those too, up to FileSure's limit of 10 shared links.
2. Copy-paste prompts for all six phases
Open a new ChatGPT chat for each phase, give it the corresponding title, and paste the prompt. Upload the original CSV wherever requested.
Phase 01 – Project Understanding & Technical Planning
Start with this prompt
Writing
FileSure Take-Home Assignment – Project Planning & Technical Architecture
Act as a Senior Full-Stack Engineer and Technical Project Mentor.
I am working on a take-home engineering assignment for FileSure (filesure.in). I want to build a production-quality company search application that demonstrates strong engineering fundamentals, thoughtful UI/UX decisions, and effective use of AI-assisted development.
Project Requirements
Build a search application over a provided dataset of approximately 600 fictional Indian companies.
The application must:
Search companies by registered name.
Search using previous or old company names.
Search using company registration numbers.
Handle spelling mistakes and approximate matches.
Distinguish between companies with similar names.
Filter results by state and company status.
Display helpful messages when no results are found.
Work smoothly on mobile and desktop.
Evaluation Criteria
FileSure evaluates:
Functional correctness.
Search accuracy.
UI/UX quality and visual consistency.
Responsive design.
Empty, invalid and unusually long inputs.
Engineering decisions and reasoning.
How effectively I use and guide AI tools.
My understanding of the code and architecture.
Your Responsibilities
Help me as a technical mentor, not as a code generator.
First:
Break down the complete requirements.
Identify functional and non-functional requirements.
Recommend a suitable technology stack.
Propose a clean and maintainable project architecture.
Explain the search-engineering approach.
Identify potential technical challenges and edge cases.
Prepare a realistic implementation roadmap.
Preferred technologies:
React.js
Vite
Tailwind CSS
JavaScript
Fuse.js or another suitable search solution
Git and GitHub
Vercel deployment
You may recommend alternatives if technically justified.
Important Working Rules
Do not invent dataset columns or company records.
Do not assume functionality that is not supported by the assignment.
Ask me to provide the original CSV before making dataset-dependent decisions.
Explain the reason behind every important technical decision.
Identify trade-offs between different approaches.
Avoid unnecessary dependencies and overengineering.
Keep the solution understandable enough for me to explain in a live technical interview.
Work in small, verifiable steps.
Start by analyzing the assignment requirements and preparing the technical plan. Do not generate the entire application at once.
Phase 02 – Dataset Analysis & Search Strategy
Upload the original FileSure CSV in this new chat.
Writing
FileSure Company Search – Dataset Analysis & Search Engineering
Act as a Senior Data Engineer and Search Systems Engineer.
I am developing the FileSure company-search assignment. I have attached the original CSV dataset provided by FileSure.
The application must search approximately 600 fictional companies using:
Registered company names.
Previous company names.
Company registration numbers.
Misspelled or partially typed names.
State filters.
Company status filters.
Your Tasks
1. Dataset Inspection
Inspect the actual CSV and report:
Total number of records.
Total number of columns.
Column names and data types.
Missing values.
Duplicate records.
Inconsistent formatting.
Potentially confusing or similar company names.
2. Search Field Identification
Identify which actual columns should support:
Current company name.
Previous company name.
Registration number.
State.
Company status.
Do not assume that these exact column names exist.
3. Search Algorithm
Recommend an appropriate search strategy:
Exact matching.
Case-insensitive matching.
Partial matching.
Fuzzy matching.
Typo tolerance.
Registration-number matching.
Ranking and relevance scoring.
Compare suitable libraries such as Fuse.js and explain your selection.
4. Search Result Quality
Explain how to distinguish similar companies and prevent irrelevant matches.
5. Data Preparation
Recommend a safe preprocessing and normalization strategy without modifying the original source data.
6. Testing Strategy
Create test cases using actual records from the supplied dataset, including:
Exact company-name searches.
Misspelled names.
Previous-name searches.
Registration-number searches.
Similar company names.
Missing or invalid inputs.
Queries with no matching results.
Working Rules
Use the attached CSV as the source of truth.
Never invent records or columns.
Clearly identify any assumptions.
Explain the technical reasoning.
Do not generate the complete application yet.
Give me implementation-ready recommendations that I can understand and defend during a live interview.
Start with the dataset audit and wait for my confirmation before moving to implementation.
Phase 03 – UI/UX & Frontend Development
Writing
FileSure Company Search – UI/UX Design & Frontend Engineering
Act as a Senior Frontend Engineer and UI/UX Designer.
I am building a company-search platform for FileSure, which provides Indian company and LLP business intelligence.
The target users include:
Chartered Accountants (CAs).
Lawyers.
Business owners.
Professionals searching for official company information.
The application should feel like a polished, professional business intelligence product, not a basic student project.
Design Objectives
Create an interface that is:
Professional and trustworthy.
Minimal, clean and modern.
Easy to understand without instructions.
Responsive across mobile, tablet and desktop.
Accessible and consistent.
Fast and visually organized.
Required UI Components
Professional header and branding.
Main search section.
Search input with clear placeholder and search guidance.
Search results with readable company information.
State filter.
Company status filter.
Result count.
Loading state where applicable.
Empty state.
No-results state with suggestions.
Clear-filter option.
Responsive mobile layout.
Technical Stack
React.js
Vite
Tailwind CSS
JavaScript
Lucide React
Development Instructions
First propose:
Design direction.
Color palette.
Typography.
Spacing system.
Component hierarchy.
Responsive behavior.
Then implement the UI in small components.
Do not hardcode fake company records into the final application. Use the actual FileSure dataset and the agreed data structure.
Quality Requirements
Avoid unnecessary animations.
Avoid excessive gradients and decorative elements.
Use consistent spacing and typography.
Make the search experience the main focus.
Ensure readable company information.
Keep the code modular and maintainable.
Explain each component and important styling decision. Do not generate the entire frontend in one enormous code block. Work file by file and wait for my review between major stages.
Phase 04 – Search Implementation & Integration
Writing
FileSure Company Search – Search Logic & Application Integration
Act as a Senior JavaScript Engineer specializing in frontend search systems.
I have completed the initial frontend and dataset analysis for the FileSure company-search assignment.
Now help me implement and integrate the complete search functionality.
Required Functionality
Search by registered company name.
Search by previous company names.
Search by company registration number.
Case-insensitive searching.
Partial-name matching.
Typo-tolerant fuzzy matching.
Relevant result ranking.
State-based filtering.
Company-status filtering.
Combined search and filter functionality.
Clear-filter functionality.
Helpful empty and no-results states.
Technical Expectations
Use the agreed React architecture.
Use Fuse.js or the previously selected search library.
Normalize search input appropriately.
Avoid unnecessary re-rendering.
Keep search logic separate from UI components.
Ensure company numbers are not incorrectly treated as approximate names.
Ensure filters work together correctly.
Avoid duplicate results when searching current and previous names.
Implementation Process
For each feature:
Explain the logic.
Identify the relevant file.
Implement the code.
Explain important functions.
Show sample input and output.
Test edge cases.
Identify possible bugs.
Important
Do not replace my entire project with a new implementation.
Work with the existing project structure and code that I provide. If a change is needed, explain why before making it.
The objective is to create an accurate, maintainable search application that I can independently explain and modify during FileSure's live technical round.
Phase 05 – Testing, Debugging & Optimization
Writing
FileSure Company Search – Quality Assurance, Debugging & Optimization
Act as a Senior QA Engineer and Frontend Performance Engineer.
I have developed the FileSure company-search application. Your task is to perform a systematic quality review.
Do not assume the application is correct simply because it runs.
Testing Areas
A. Search Functionality
Exact name matching.
Partial name matching.
Spelling mistakes.
Previous company names.
Registration-number searches.
Similar company names.
Case variations.
Leading and trailing spaces.
B. Filters
State filtering.
Status filtering.
Combined filters.
Clearing filters.
Zero-result filter combinations.
C. Input Edge Cases
Empty input.
Whitespace-only input.
Very long input.
Special characters.
Numbers and alphabetic combinations.
Invalid queries.
D. UI/UX
Mobile responsiveness.
Desktop responsiveness.
Search-result readability.
No-results experience.
Empty states.
Accessibility.
Consistent visual hierarchy.
E. Technical Quality
JavaScript errors.
React warnings.
Incorrect state updates.
Duplicate results.
Unnecessary rendering.
Performance with the complete dataset.
Incorrect matching and ranking.
Your Output
Provide:
Test-case table.
Actual expected behavior.
Identified defects.
Severity of each defect.
Recommended fixes.
Regression-testing checklist.
Final quality assessment.
Working Rules
Inspect my actual code and dataset.
Do not claim a test passed unless it was actually performed.
Do not fabricate testing results.
Explain the cause of every identified bug.
Fix one issue at a time.
Preserve existing working functionality.
Help me reach a reliable, production-quality result before deployment.
Phase 06 – Deployment, Documentation & Final Submission
Writing
FileSure Company Search – Production Deployment & Submission Review
Act as a Senior Software Engineer and Deployment Reviewer.
I have completed the FileSure company-search application and need to prepare it for final submission.
Required Deliverables
Public live application link.
Public GitHub repository.
Complete and unedited AI conversation history.
Markdown exports of AI conversations in an ai-chats folder.
A project demonstration video (approximately 5 minutes, maximum 10 minutes).
Your Responsibilities
1. GitHub Review
Verify project structure.
Check that all source code is pushed.
Check that the repository is public.
Review README.md.
Check for accidental secrets or unnecessary files.
Verify the ai-chats folder organization.
2. Deployment
Guide me through:
GitHub repository setup.
Vercel deployment.
Production build verification.
Environment and asset checks.
Public accessibility without login.
Mobile and desktop testing.
3. Final Functional Review
Check that:
Search works correctly.
Old company names are searchable.
Registration numbers are searchable.
Typo tolerance works.
State and status filters work.
Similar companies are distinguishable.
Empty and no-results states are helpful.
4. AI Conversation Submission
Explain how to:
Share the actual ChatGPT conversations.
Export the complete conversation history into Markdown.
Preserve original user and assistant messages.
Save exports in ai-chats/.
Verify that shared links are accessible.
Never generate replacement conversations or fabricate AI usage.
5. Video Preparation
Help me understand how to demonstrate:
What I built.
Important technical decisions.
How I used and guided AI.
One genuine example where AI produced an incorrect result.
How I identified and fixed the problem.
Do not write a script for me to read. Help me prepare talking points so I can explain the project naturally.
6. Final Submission Checklist
Create a checklist covering all four required deliverables and verify that every link is accessible without signing in.
The deadline is 29 December 2026 at 11:59 PM India time.
Help me complete the final review without overlooking any FileSure requirement.
3. How to manage these conversations professionally
Use these titles in ChatGPT:
Chat
Conversation title
01
FileSure – Project Planning
02
FileSure – Dataset & Search Analysis
03
FileSure – UI/UX Development
04
FileSure – Search Engineering
05
FileSure – QA & Debugging
06
FileSure – Deployment & Submission
Important workflow:
At the beginning of each phase, paste the corresponding prompt.
Upload relevant files, code or screenshots.
Ask questions naturally as you work.
Share genuine errors and debugging attempts.
Ask for explanations whenever you don't understand something.
Do not generate artificial questions just to make the conversation look longer.
4. How to prepare the AI chat submission
FileSure requires two things: shareable AI conversation links and Markdown exports.
AI conversation submission checklist
0 of 8 completed
0%
Create the six phase-wise conversations.
Include all AI conversations actually used for the assignment.
Use ChatGPT's Share option to create shareable links.
Export complete conversations into Markdown (.md).
Preserve original messages without editing.
Create an ai-chats folder in the GitHub repository.
Save the Markdown exports in that folder.
Check that shared links open without requiring your account login.
5. My recommendation
Don't spend too much time making conversations look impressive. FileSure specifically wants to understand your actual engineering process.
A strong submission will demonstrate:
You understood the problem before coding.
You inspected the actual dataset.
You made reasoned technical decisions.
You challenged incorrect AI suggestions.
You tested the application yourself.
You can explain every important part of your implementation.
One important point: The prompts above are starting instructions, not substitutes for actual work. The final conversations must show what you genuinely did, including mistakes, corrections and follow-up questions.
6. Let's begin
Your first action should be:
Create the first new ChatGPT conversation.
Name it FileSure – Project Planning.
Paste Phase 01's prompt.
Upload the FileSure CSV when we reach Phase 02.
Send me the original CSV here as well. We'll use the actual data to make the technical architecture and search strategy accurate.
Our target is a working, tested and professionally presented submission by 28 December, leaving 29 December as a safety buffer.

### User #3
i have only time today and tomorrow

### Assistant #3
Understood. Then we need to change our strategy completely.
You have only 2 days (28–29 December). We cannot afford to spend hours preparing separate AI conversations or overengineering the application.
My recommendation: Build a functional, polished application first. Documentation and submission come second.
FileSure: 2-Day Emergency Execution Plan
Deadline: 29 December 2026, 11:59 PM IST
DAY 1 – 28 December: Build & Deploy
Priority
Task
Target
1
Download and inspect CSV
30 minutes
2
Set up React + Vite + Tailwind
30 minutes
3
Build professional UI
1.5 hours
4
Implement fuzzy search
1.5 hours
5
Implement state/status filters
45 minutes
6
Handle empty results and edge cases
45 minutes
7
Test application
45 minutes
8
Deploy on Vercel
30 minutes
9
Push code to public GitHub
30 minutes
Today's target: A working, deployed application.
DAY 2 – 29 December: Quality & Submission
Priority
Task
Target
1
Test all search functionalities
1 hour
2
Fix bugs and UI issues
1 hour
3
Complete README.md
30 minutes
4
Organize AI chats in Markdown
45 minutes
5
Record project demonstration
1 hour
6
Upload video and verify accessibility
30 minutes
7
Complete FileSure submission form
30 minutes
Keep at least 2 hours as a safety buffer.
AI Chat Strategy – Don't Waste Time
Instead of six separate conversations, I recommend just three focused conversations.
Chat
Purpose
01 – FileSure Engineering & Planning
Requirements, dataset, architecture
02 – FileSure Development & Debugging
Complete application development
03 – FileSure Testing & Deployment
Testing, fixes and deployment
Keep your actual conversations complete and unedited. Submit every AI conversation used for the assignment, not just these three.
Important: Four Mandatory Deliverables
Before submitting, verify:
Live website URL (publicly accessible).
Public GitHub repository.
Complete AI chat links and Markdown exports inside ai-chats/.
5–10 minute video demonstrating your actual project, face and voice.
Remember: FileSure specifically says that without AI chats and the video, the project will not be reviewed.
NOW – Let's Start Building
I need only two things from you.
1. Download the original company CSV from the FileSure assignment page and upload it here.
2. Tell me your current development status:
A. Starting completely from zero.
B. React project already created.
C. UI partially completed.
D. Search functionality already implemented.
Once you provide these, we'll start implementation immediately.
My target: Have the complete application deployed by tonight, 28 December. Tomorrow should be reserved for testing, video recording and submission.
No unnecessary features. No wasted time. Our priority is a working application that satisfies every FileSure requirement.

### User #4
can you give me unique repo name and description

### Assistant #4
I recommend choosing a repository name that sounds like a real product rather than a college assignment.
My Top Recommendation
Repository Name: findora-company-intelligence
Description:
A smart, typo-tolerant company discovery platform that helps users find Indian companies using registered names, previous names, and registration numbers, with intelligent search, relevance ranking, and state and status filters.
Other Unique Repository Names
Repository Name
Concept
corpseek
Intelligent company discovery
entitylens
Company identity and search intelligence
firmora
Modern business search platform
companyiq
Smart company information discovery
registrynest
Company registry search
corpfind-ai
AI-assisted company discovery
verifirm
Company identity exploration
GitHub Repository Setup
My preferred choice:
Name: findora-company-intelligence
Description: Use the description above.
Visibility: Public
License: Don't add one unless you have decided on the licensing terms.
README: Yes
Topics: react, vite, fuzzy-search, company-search, javascript, tailwindcss
One suggestion: Use Findora as the product name in your website header and GitHub repository. It gives your project a consistent product identity. Make sure the name is not already being used by a relevant existing product before finalizing it.

### User #5
Hey Chat, how can I start from a new chat? Because, because Juz will also ask for submission of chat link. What I can talk with you, and how can I start for chatting? Because chatting submission is very critical. Because how I can create a PDF, or how can I use AI tool by using Integravity or any AI tool. Can you give me a suggestion? How can I start by using new chat, or can I submit this chat?

### Assistant #5
Yes. I understand your concern. FileSure is specifically evaluating how you use AI during development, not just the final website.
My recommendation is to start a fresh, dedicated ChatGPT conversation for actual development. However, you should not discard this current conversation: it contains genuine project-planning discussions that contributed to your work.
Let's organize this professionally.
1. Can you submit this current chat?
YES. You can submit this conversation as your initial planning and AI-assisted project discussion.
FileSure asks for:
Shareable links to your AI conversations (maximum 10).
Complete, unedited Markdown exports of those conversations.
A folder named ai-chats in your public GitHub repository.
Do not create artificial conversations just to make your AI usage look professional.
2. My recommended AI workflow
You can use multiple AI tools. FileSure explicitly allows ChatGPT, Claude, Cursor, Copilot and other AI tools.
Here is the workflow I recommend:
AI Tool
Purpose
ChatGPT
Requirements, architecture, debugging and technical explanations
Cursor
Writing and modifying project code
Claude
Reviewing code and identifying potential problems
GitHub
Version control
Vercel
Deployment
You don't need to use all of them. ChatGPT + Cursor is sufficient for this assignment.
3. Start a new ChatGPT conversation
Create a new chat.
Conversation title:
FileSure | Company Search – Engineering & Development
Now paste this opening prompt.
FileSure – Development Conversation Starter
Project: Findora – Intelligent Company Search Platform
I am developing a take-home engineering assignment for FileSure.
The objective is to build a professional company-search application over a dataset of approximately 600 fictional companies.
I want you to act as my Senior Full-Stack Engineering Mentor.
Project Requirements
The application must support:
Company-name search.
Previous company-name search.
Company registration-number search.
Typo-tolerant fuzzy searching.
Distinguishing between similarly named companies.
State-based filtering.
Company-status filtering.
Helpful empty and no-results states.
Responsive mobile and desktop interfaces.
Technology Stack
React.js
Vite
Tailwind CSS
JavaScript
Fuse.js
GitHub
Vercel
How I Want to Work
I don't want to blindly copy-paste code.
For every implementation:
Explain the requirement.
Recommend an appropriate solution.
Explain why that approach is suitable.
Help me implement it step by step.
Explain important functions and logic.
Help me test the implementation.
Identify bugs and suggest improvements.
Important Engineering Principles
Use the original FileSure CSV as the source of truth.
Never invent company records or dataset columns.
Avoid unnecessary libraries and overengineering.
Maintain clean, modular and understandable code.
Prioritize functionality, accuracy and UI/UX.
Do not claim something works unless it has actually been tested.
Challenge incorrect assumptions and explain technical trade-offs.
Final Objective
Deliver a working, publicly accessible, responsive company-search application that satisfies FileSure's assignment requirements.
I also need to understand my implementation well enough to demonstrate it in a live technical interview.
First, ask me for the original CSV and inspect my current development status. Then guide me through implementation.
After sending this prompt, upload your original CSV.
Continue the conversation naturally. For example:
"I have downloaded the dataset. Please inspect its structure."
"Why are we choosing Fuse.js instead of a basic JavaScript filter?"
"I implemented the search functionality. Can you review my approach?"
"I am getting this error. Help me identify the root cause."
"Can you explain this function? I want to understand it before proceeding."
These are genuine engineering discussions worth documenting.
4. How to prepare your AI chat submission
This is particularly important because FileSure explicitly says Markdown, not PDF or screenshots.
Create this folder in your GitHub project:
text
findora-company-intelligence/
│
├── src/
├── public/
├── ai-chats/
│   ├── 01-project-planning.md
│   ├── 02-development.md
│   ├── 03-debugging.md
│   └── 04-testing-deployment.md
│
├── README.md
├── package.json
└── index.html
These are suggested filenames. Include every actual conversation you used, without editing its contents.
How to export ChatGPT conversations
Open the actual ChatGPT conversation.
Click its Share button.
Generate a shareable link.
Copy the link.
Use a chat-export browser extension to export the complete conversation as Markdown (.md).
Save the original export inside ai-chats/.
Open the Markdown file and verify that both your messages and AI responses are present.
Repeat this for every AI conversation.
Important: Do not convert the Markdown exports into PDFs. FileSure explicitly requires Markdown.
5. What about using Cursor or another AI coding tool?
You can use Cursor to develop the application.
For example:
Open your React project in Cursor.
Ask it to implement one feature at a time.
Review the suggested changes.
Test the code.
Ask follow-up questions when something goes wrong.
Preserve the genuine AI interaction history.
If you use another AI tool, its conversations must also be included in your AI usage submission.
6. My final recommendation
Use this structure:
Conversation
Purpose
Current ChatGPT conversation
Initial assignment understanding and planning
New ChatGPT conversation
Actual engineering and implementation
Cursor conversation
Code generation and debugging, if used
Additional ChatGPT conversation
Testing and final deployment, if needed
Remember, you can submit up to 10 AI conversation links, not necessarily 10.
One important thing before we start
I want you to follow this order:
Step 1: Keep this conversation for your initial planning record.
Step 2: Open a new ChatGPT conversation and paste the development prompt above.
Step 3: Upload the original FileSure CSV.
Step 4: Start actual implementation.
Step 5: Save your genuine AI conversations as Markdown.
Step 6: Complete the website, GitHub repository, deployment and demonstration video.
My strongest advice: Don't try to impress FileSure by showing how many AI tools you used. Impress them by showing how intelligently you used AI, identified its mistakes, and made engineering decisions yourself.
We have very little time left. Let's prioritize a working product over documentation aesthetics.

### User #6
pehel react website bna le then csv file ka need hai rigjt

### Assistant #6
Yes! बिल्कुल सही. पहले React website का UI और basic structure बना लेते हैं। उसके बाद original CSV integrate करेंगे।
लेकिन एक बात: CSV के बिना हम frontend बना सकते हैं, लेकिन actual search functionality और company data testing CSV मिलने के बाद ही करेंगे।
Our development sequence
Step
Task
Dataset required?
1
React + Vite setup
No
2
Professional UI design
No
3
Search bar
No
4
Company result cards
No (temporary UI only)
5
State and status filters
No
6
Integrate original CSV
Yes
7
Fuzzy search implementation
Yes
8
Testing and deployment
Yes
Step 1: Create React project
Open VS Code terminal:
bash
npm create vite@latest findora-company-intelligence -- --template react

cd findora-company-intelligence

npm install

npm install lucide-react fuse.js

npm install tailwindcss @tailwindcss/vite

npm run dev
Step 2: Start with this prompt in Cursor / Antigravity
Findora React Frontend Development Prompt
Act as a Senior Frontend Engineer and UI/UX Designer.
Build a professional company discovery platform named FINDORA.
Technology:
React.js
Vite
JavaScript
Tailwind CSS
Lucide React
PROJECT OBJECTIVE: Create a modern company-search interface for discovering Indian companies.
DESIGN DIRECTION:
Premium business intelligence dashboard.
Minimal, professional and trustworthy appearance.
Clean typography and consistent spacing.
White/light background with navy and blue accents.
Responsive design.
Avoid generic AI-generated dashboard aesthetics.
REQUIRED COMPONENTS:
Navbar
FINDORA branding.
Navigation links.
Professional layout.
Hero Section
Heading: Discover Companies. Find Clarity.
Subtitle explaining company discovery.
Large search input.
Search icon and clear button.
Search Filters
State dropdown.
Company status dropdown.
Clear filters button.
Results Section
Result count.
Company cards.
Company name.
Registration number.
State.
Company status.
Previous names where available.
Empty State
Helpful message.
Search suggestions.
Footer
FINDORA branding.
Short product description.
IMPORTANT DEVELOPMENT RULES:
Do not invent actual company records.
Do not hardcode fake companies as real search results.
Use clearly labelled temporary UI placeholders only if needed.
Keep components modular.
Create reusable React components.
Ensure mobile responsiveness.
Do not implement fake search functionality.
Prepare the frontend for future CSV integration.
Keep the existing Vite project structure.
Create the frontend step by step and explain every important file.
Step 3: Expected project structure
text
findora-company-intelligence/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SearchFilters.jsx
│   │   ├── CompanyCard.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
└── index.html
Your task right now
Create the React project.
Open it in VS Code.
Give the prompt to Antigravity or Cursor.
Generate the frontend.
Share a screenshot of your completed UI here.
Target: Complete the frontend first, then integrate the actual CSV.
Don't spend time on unnecessary features. We have only today and tomorrow.

### User #7
i am aleady working in antigravity for creating web by using react

### Assistant #7
Perfect! Then don't create another React project. Continue in your existing Antigravity workspace.
We will use Antigravity for implementation and ChatGPT for technical guidance, code review and debugging.
Step 1: Give this prompt to Antigravity
Findora – Existing React Project Review
Act as a Senior React Frontend Engineer.
I am already working on the FINDORA – Company Intelligence project using React and Vite.
Before making any changes, inspect my entire existing project.
Your tasks:
Understand the existing folder structure.
Identify implemented components and features.
Check the current UI and design quality.
Identify missing assignment requirements.
Check for errors and unnecessary dependencies.
Verify whether the project is properly structured for future CSV integration.
IMPORTANT:
Do not create a new project.
Do not delete or overwrite existing working code.
Do not introduce fake company records.
Do not modify files unnecessarily.
Do not implement the CSV integration yet.
Preserve existing functionality.
First provide a development audit containing:
Completed features.
Missing features.
Technical issues.
Recommended improvements.
Next implementation steps.
Wait for my approval before making modifications.
Step 2: What I need from you
Share these three things:
Screenshot of your current Antigravity website.
Your current project folder structure.
Antigravity's response after running the audit prompt.
Step 3: Our development strategy
Priority
Work
1
Review existing React website
2
Complete UI/UX
3
Implement search interface
4
Integrate original CSV
5
Implement fuzzy search
6
Add state/status filters
7
Test all requirements
8
GitHub + Vercel deployment
One important instruction: Don't let Antigravity rewrite your entire application. We will improve your existing code incrementally.
Let's first see what you have already built.

### User #8
[Attachment: 1 uploaded image (`alt="Uploaded an image"`)]
this is my working app

### Assistant #8
I've reviewed your screenshot. Honestly, your application is already looking quite good. Do not restart the project or create another React application. We should improve what you have.
Your current application is named FileSure – Corporate Registry Search.
1. What you've already built
From your screenshot, I can see:
Feature
Visible status
Professional navbar
✅
Company search bar
✅
Search by name, previous name and CIN
✅
State filter
✅
Status filter
✅
Company result cards
✅
Registration number
✅
Company status badges
✅
Incorporation date
✅
Paid-up capital
✅
600-company dataset indicator
✅
Mobile responsiveness
Antigravity reports mobile fixes
Your UI already has a professional corporate-registry appearance.
2. What we need to verify
There are some important requirements that I cannot confirm from a screenshot alone.
Does fuzzy search actually find spelling mistakes?
Does searching previous company names work?
Are registration numbers searchable?
Do state and status filters work together?
Can users distinguish similarly named companies?
Does the application handle empty and invalid searches?
Is the 600-company dataset the original FileSure CSV?
The seventh point is particularly important. We must not submit invented or independently generated records as the provided dataset.
3. Give this prompt to Antigravity NOW
Since your application already exists, ask Antigravity to conduct a complete assignment compliance audit.
FileSure – Existing Application Compliance Audit
Act as a Senior Software Engineer and QA Lead.
I have already developed a React application for the FileSure Company Search assignment.
The current application includes:
Company search interface.
Search input.
State and status filters.
Company result cards.
CIN/registration numbers.
Incorporation dates.
Paid-up capital.
Company status badges.
A dataset indicator showing 600 companies.
IMPORTANT: Do not redesign or rewrite my application.
I want you to conduct a complete audit against the original FileSure assignment requirements.
PHASE 1: DATASET AUDIT
Identify where the 600 company records come from.
Check whether the original FileSure CSV is being used.
Identify all actual dataset fields.
Check missing values and duplicate records.
Verify previous company names are supported.
PHASE 2: FUNCTIONAL TESTING Test these features using actual dataset records:
Exact company-name search.
Misspelled company-name search.
Previous company-name search.
Exact registration-number search.
Partial registration-number search.
Similar company-name distinction.
State filtering.
Status filtering.
Combined filtering.
Empty search.
No-results search.
Very long search input.
PHASE 3: UI/UX TESTING
Desktop viewport: 1280 × 800.
Mobile viewport: 375 × 812.
Check layout, spacing, typography and readability.
Check search input usability.
Check company result cards.
Check empty and error states.
PHASE 4: CODE QUALITY
Inspect React components.
Identify runtime errors.
Check console warnings.
Identify unnecessary dependencies.
Check performance and search ranking.
Verify that the application builds successfully.
PHASE 5: FINAL REPORT
Provide a table containing:
Requirement.
Current implementation.
Test performed.
Actual result.
Pass/fail.
Required improvement.
Do not fabricate test results.
Do not modify any files until you provide the audit report and receive my approval.
4. Our immediate next steps
I want to complete this in the following order:
Priority
Work
1
Verify original CSV integration
2
Verify search accuracy
3
Fix missing functionality
4
Test mobile and desktop
5
Deploy to Vercel
6
Prepare AI chat exports
7
Record demonstration video
5. One thing I need from you
Please answer this:
Have you already downloaded the original CSV from FileSure and integrated it into your React application?
A. Yes, original CSV integrated.
B. Downloaded CSV, but not integrated.
C. Not downloaded yet.
D. Using temporary/generated company data.
This is our next critical decision. We should verify the dataset before spending more time polishing the UI.

### User #9
[Attachment: 1 uploaded image (`alt="Uploaded an image"`), no message text]

### Assistant #9
Good progress! I've checked your latest screenshot. Your Antigravity agent has completed its review and is proposing two changes.
1. Antigravity's proposed changes
Change
Recommendation
Fix double dropdown arrow in FilterBar.jsx
✅ Approve
Add professional README.md
✅ Approve
Both are useful for the FileSure submission.
2. What should you do now?
Tell Antigravity:
Writing
I approve both proposed changes.
Fix the duplicate dropdown arrow in FilterBar.jsx.
Create a concise, professional README.md documenting the project overview, technology stack, architecture, dataset integration, search functionality, setup instructions and testing commands.
Please preserve all existing working functionality.
After implementation:
Run the production build.
Check for console errors.
Verify desktop and mobile layouts.
Report exactly which files were modified.
Do not introduce fake company data or unverified functionality.
3. Our next important task
After these changes, we need to verify the actual dataset.
I want to check:
Are all 600 records loaded from the original CSV?
Does fuzzy search work?
Can we search previous company names?
Does CIN search work?
Are similar company names distinguishable?
4. Tell me one thing
Have you downloaded the original FileSure CSV?
A. Yes, downloaded and integrated.
B. Downloaded but not integrated.
C. Not downloaded yet.
My priority now is to ensure your application satisfies the actual assignment requirements, not just looks attractive.

### User #10
Applied the <select> single-arrow fix (FilterBar.jsx + src/index.css) and created README.md. Tests (33/33) and production build succeeded. Running the final desktop (1280×800) and mobile (375×812) verification on http://localhost:4173.

Both approved changes are complete and verified against the live production build.

### Files Modified / Created

1. FilterBar.jsx — Removed the redundant custom <ChevronDown /> SVG (and its unused import), removed appearance-none, and changed padding from pl-3 pr-9 to px-3 so each <select> displays a single native dropdown arrow cleanly across browsers.
2. index.css — Removed the unlayered select { appearance: none; } and select::-ms-expand overrides so standard desktop Chrome/Safari/Firefox don't end up hiding the native arrow now that the custom SVG is gone.
3. README.md — Added concise, accurate documentation covering overview, stack, architecture, dataset integration (all verified counts/fields), search & filter behavior, setup/test commands, and key design decisions.

### Verification Results

- Unit & regression tests (npm test): 33 / 33 passed (2 test files, 107ms).
- Production build (npm run build): Passed (3.47s) — dist/assets/index-CoduZGXd.css (5.72 kB gzipped), dist/assets/index-Co3b476m.js (107.23 kB gzipped).
- Desktop (1280×800) preview check (http://localhost:4173): Pass     &#x20;
  - Both All states and All statuses <select> controls render only 1 dropdown arrow (0 inline SVGs inside wrappers).
  - Combined filter Maharashtra + Under Liquidation → Showing 12 of 12 filtered companies with active filter pills.
  - Clear filters → restores Showing 20 of 600 companies and resets URL.
  - 0 console errors / React warnings.
- Mobile (375×812) preview check (http://localhost:4173): Pass     &#x20;
  - Each <select> renders only 1 dropdown arrow and stacks cleanly full-width.
  - No horizontal overflow (header/main 359.68px, cards/inputs 327.70px).
  - Compact StatusBadge pill (69.77 × 21.59px) and single-line readable CIN (U67246MH2007PTC135483).
  - 0 console errors / React warnings.

(I left the vite preview server running at http://localhost:4173 since you had that tab open; let me know when you're ready to stop it or prep for GitHub + Vercel deployment.)

### Assistant #10
Excellent! This is a significant milestone. Your application has passed its reported unit tests, production build and desktop/mobile checks.
Don't modify the UI further unless testing identifies an actual problem. We should now focus on functional correctness and submission.
1. Current project status
Requirement
Status
React application
✅
Professional UI
✅
Search interface
✅
State and status filters
✅
Company result cards
✅
Dropdown UI fix
✅
README.md
✅
Unit tests (33/33)
✅
Production build
✅
Desktop responsiveness
✅
Mobile responsiveness
✅
Original CSV verification
⏳
Search accuracy verification
⏳
GitHub deployment
⏳
AI chat exports
⏳
Demo video
⏳
2. Next task: Verify the original CSV
Give this prompt to Antigravity.
FileSure – Final Dataset and Search Verification
Act as a Senior Data Engineer and QA Engineer.
The existing Findora/FileSure React application has passed 33 unit tests and its production build.
Now perform a detailed dataset and search verification.
IMPORTANT: Do not modify the application yet.
Identify the exact CSV file currently used by the application.
Verify whether it is the original CSV supplied by FileSure.
Verify the actual number of company records.
List all dataset columns.
Identify the fields used for current names, previous names, CIN, state and status.
Check missing values and duplicate records.
Verify that all 600 original records are loaded correctly.
Test exact company-name search.
Test typo-tolerant search.
Test previous company-name search.
Test full and partial CIN searches.
Test similar company names.
Test combined state and status filters.
Use actual CSV records for testing.
Provide:
Dataset audit.
Search test results.
Failed test cases.
Identified issues.
Recommended corrections.
Do not fabricate test results or company records.
Preserve the existing implementation until I approve any changes.
3. After dataset verification
Our next steps will be:
Fix any search-related issues.
Push the complete project to public GitHub.
Deploy on Vercel.
Verify the live website.
Export genuine AI conversations into ai-chats/.
Record your demonstration video.
Important: localhost:4173 is only your local production preview. FileSure needs a publicly accessible URL.
4. One thing I need
Please share Antigravity's dataset audit report after running the prompt.
We are now moving from UI development to actual engineering validation. That's where we can make your submission substantially stronger.

### User #11
Uploaded a file

### Assistant #11
Excellent! This is the most important testing report so far. Your application has passed most of the functional checks, and Antigravity has identified three genuine search-engineering problems.
My recommendation: APPROVE all three corrections.
Your original FileSure dataset is verified, and all 600 records are loaded correctly. The uploaded report confirms the original CSV is byte-for-byte identical to the project CSV. Pasted markdown(20261228-075059)
1. Current audit results
Feature
Result
Original CSV verification
✅ PASS
600 records loaded
✅ PASS
Exact company-name search
✅ 600/600
Previous-name search
✅ 90/90
Full CIN search
✅ 600/600
Partial CIN search
⚠️ Partial
Similar company distinction
✅ PASS
State + status filters
✅ 40/40
Typo-tolerant search
❌ Needs improvement
Source: Antigravity's exhaustive search report. Pasted markdown(20261228-075059)
2. Three corrections we must make
Issue 1: Typo tolerance
For example:
Bulepeak should find Bluepeak.
Cahndika should find Chandika.
Mnathan should find Manthan.
Qullon should find Quillon.
Issue 2: Search ranking and recall
Some valid companies containing additional words such as "India" are missing because their fuzzy-search scores exceed the current threshold.
Issue 3: Partial CIN search
These searches currently fail:
TG1997
1997PTC
All three issues have documented root causes and proposed corrections. Pasted markdown(20261228-075059)
3. Give this approval prompt to Antigravity
Writing
I approve all three recommended search-engineering corrections.
Please implement them carefully in the existing application.
Improve fuzzy search using Damerau-Levenshtein distance to support adjacent character transpositions and improve single-word typo matching.
Improve partial recall so that valid companies containing additional words such as "India" are not incorrectly excluded.
Extend CIN-like query detection to support state-year and year-entity fragments such as TG1997 and 1997PTC.
Add automated regression tests for all previously failing cases.
IMPORTANT ENGINEERING REQUIREMENTS:
Preserve all existing working functionality.
Do not introduce unrelated changes.
Avoid false-positive search results.
Preserve relevance ranking.
Do not modify the original CSV.
Keep exact CIN matching reliable.
Explain the algorithmic changes.
VERIFICATION REQUIREMENTS:
Run the complete 600-record exhaustive search suite again.
Specifically verify:
All previously failing brand transposition tests.
All sector transposition tests.
Qullon: 31/31 expected records.
TG1997: 4 expected records.
1997PTC: 21 expected records.
All existing exact-name tests.
All previous-name tests.
All CIN tests.
All 40 state/status filter combinations.
Also run:
npm test
npm run build
Report actual results, including any remaining failures.
Do not claim success unless the tests have actually passed.
4. What happens after this?
Our remaining priorities:
Complete search corrections.
Verify all regression tests.
Push the project to GitHub.
Deploy on Vercel.
Prepare genuine AI chat exports.
Record the demonstration video.
Submit before the deadline.
My advice
Don't spend another hour changing colours, fonts or animations.
Your UI is already good. Your dataset is verified. Now search accuracy is the most important engineering priority.
Send me Antigravity's next verification report after it completes these corrections.

### User #12
Uploaded a file

### Assistant #12
Excellent! This is a major achievement. Your search engine has now passed the previously failing regression tests.
My recommendation: Stop feature development. Move to deployment and submission.
1. Final search verification
Antigravity reports the following results:
Test
Final result
Exact company-name search
600/600 ✅
Previous-name search
90/90 ✅
Full CIN search
600/600 ✅
CIN typo false positives
0 ✅
Brand typo tests
50/50 ✅
Sector typo tests
12/12 ✅
Quillon recall
31/31 ✅
Partial CIN segments
6/6 ✅
State × status combinations
40/40 ✅
Unrelated search probes
0 false positives ✅
Unit tests
38/38 ✅
Production build
Passed ✅
These are reported in the latest verification results. Pasted text(20261228-075529)
2. What improved technically?
Three important engineering improvements:
A. Damerau-Levenshtein distance
Your search engine can now recognize adjacent character transpositions.
Example:
Qiullon → Quillon
Argo → Agro
Mnathan → Manthan
B. Better fuzzy-search recall
Previously, some companies containing additional words such as India were excluded.
Now Quillon search returns all 31 expected records.
C. Improved CIN search
It now recognizes:
TG1997
1997PTC
PTC100685
U16488TG
The original CSV remains unchanged. Pasted text(20261228-075529)
3. Next phase: GitHub + Vercel deployment
We should now publish your application.
Step 1: Give Antigravity this prompt
Findora – Final GitHub and Vercel Deployment Preparation
Act as a Senior DevOps Engineer.
My FileSure company-search application has passed:
38/38 unit tests.
Production build.
Exhaustive 600-company search verification.
Desktop and mobile UI checks.
Now prepare the existing project for public deployment.
TASK 1: GITHUB READINESS
Inspect the existing .gitignore.
Ensure node_modules and dist are excluded.
Ensure no secrets or credentials are committed.
Verify README.md.
Verify all required source files are included.
Preserve the ai-chats directory.
Do not delete existing files.
TASK 2: PRODUCTION VALIDATION Run: npm test npm run build
TASK 3: DEPLOYMENT CONFIGURATION
Check Vite configuration.
Check public asset paths.
Verify CSV-derived JSON data is included in the build.
Identify any required Vercel configuration.
TASK 4: FINAL REPORT Tell me:
Whether the project is ready for GitHub.
Whether it is ready for Vercel.
Which files are modified.
Exact commands needed for deployment.
IMPORTANT: Do not create a GitHub repository or push code without my confirmation. Do not modify the original dataset.
Step 2: GitHub
After Antigravity confirms readiness:
bash
git init
git add .
git commit -m "Initial release: Findora company search"
Create a public repository named:
findora-company-intelligence
Then connect it:
bash
git remote add origin https://github.com/YOUR_USERNAME/findora-company-intelligence.git

git branch -M main

git push -u origin main
Step 3: Vercel
Use Vercel:
Sign in with GitHub.
Import your repository.
Framework: Vite.
Build command: npm run build.
Output directory: dist.
Deploy.
4. Remaining submission checklist
Public GitHub repository.
Live Vercel website.
Complete AI chat links.
Original Markdown exports in ai-chats/.
5–10 minute demonstration video.
Final FileSure submission form.
One important reminder: Your screenshot and previous report establish local verification, not successful public deployment. We still need to test the deployed URL independently.
5. Your next action
Run the deployment-preparation prompt in Antigravity and share its response.
We are now in the final delivery stage. Don't introduce new features or redesign the application. Preserve this tested version and focus on delivering all four required items before the deadline.

### User #13
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Tuesday, 29 December at 11:59 pm India time.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

Without the AI chats and the video, the project is not reviewed.

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- What you built. Open the page and use it, the way a customer would.
- How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- The decisions you made. What did you choose, and why? What did you decide against?
- How you steered the AI. What did you ask for, and where did you have to change its direction?
- What the AI got wrong. Show us a real example.
- How you fixed it. How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- Does it work? We’ll search for misspelt names, old names and near-twins.
- Is it well designed? Would a first-time visitor understand it and enjoy it?
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- Do you understand what you built? Can you explain it simply?

### Assistant #13
Now we have the complete official FileSure assignment guidelines. I've compared them with the development progress you've shared.
My assessment: Your technical implementation is in a strong position. Now we need to maximize your submission quality, particularly AI Steering (35 points).
1. Understand how FileSure evaluates you
The scoring distribution is:
Evaluation category
Marks
Our priority
AI Steering
35
Very High
System Architecture
20
High
Functionality
20
High
Presentation
15
High
Design
10
Good progress
Notice something important: AI Steering carries more weight than design.
FileSure wants evidence that you can:
Give AI clear instructions.
Provide sufficient technical context.
Identify incorrect AI suggestions.
Test generated code.
Correct AI mistakes.
Understand the final implementation.
Your debugging of the fuzzy-search algorithm is particularly valuable evidence.
2. How your current project matches the requirements
Your project: Findora – Intelligent Company Search Platform.
Official requirement
Your implementation
Search by company name
Implemented
Search by previous name
Implemented
Search by CIN
Implemented
Handle spelling mistakes
Improved using Damerau-Levenshtein
Distinguish similar companies
Company details and CIN
State filtering
Implemented
Status filtering
Implemented
Empty/no-results states
Needs final verification
Mobile responsiveness
Verified locally
Professional design
Implemented
600-company dataset
Original CSV verified
Your latest Antigravity report also recorded 38/38 passing tests.
3. The most important part: AI Steering
I want you to understand how to present your actual engineering journey.
You have a particularly good example.
Real example: AI initially got search wrong
Initially, your fuzzy-search implementation failed on queries such as:
Qiullon
Mnathan
Argo
It also missed some valid companies containing the word "India".
You didn't simply accept the AI's initial implementation.
You asked Antigravity to:
Investigate the root cause.
Run exhaustive tests against the 600 records.
Identify why transpositions failed.
Improve the matching algorithm.
Add regression tests.
Verify the corrections.
The solution introduced Damerau-Levenshtein distance and improved CIN fragment detection.
This is exactly the kind of genuine engineering story FileSure wants to understand.
4. Your video: What you should demonstrate
FileSure explicitly says not to read an AI-generated script.
Instead, prepare these six talking points on paper.
Section
What to demonstrate
1. Introduction
What Findora does
2. Customer experience
Search for an actual company
3. Search intelligence
Demonstrate a spelling mistake
4. Filters
Demonstrate state and status filtering
5. Engineering decisions
Explain fuzzy matching and CIN detection
6. AI steering
Show the original search failure and how you fixed it
One particularly important demonstration
Show this example:
Before correction: Qiullon → No results.
After correction: Qiullon → Quillon-related companies.
Explain:
What went wrong.
How you discovered it.
What you asked AI to investigate.
How you verified the correction.
This is much stronger than simply saying you used ChatGPT or Antigravity.
5. Your final submission checklist
There are four mandatory deliverables.
Deliverable
Required action
Live website
Public Vercel URL
Code repository
Public GitHub repository
AI conversations
Share links + complete Markdown exports
Demonstration video
5–10 minutes, screen + face + voice
Important: AI conversations
Create this structure:
text
findora-company-intelligence/
│
├── src/
├── data/
├── public/
├── ai-chats/
│   ├── 01-chatgpt-planning.md
│   ├── 02-antigravity-development.md
│   ├── 03-search-debugging.md
│   ├── 04-testing-and-verification.md
│   └── 05-deployment.md
│
├── README.md
├── package.json
└── index.html
These filenames are suggestions. Include all actual conversations used for the assignment, including relevant conversations from this ChatGPT session.
Do not ask AI to recreate your conversation history. Export the actual conversations directly from the respective tools.
Also, do not submit only the Markdown files. FileSure requires shareable conversation links as well.
6. My recommended execution order
We have very limited time, so follow this order:
Priority 1 – Deployment
Push code to public GitHub.
Deploy on Vercel.
Test the live URL without signing in.
Priority 2 – AI documentation
Export ChatGPT conversations.
Export Antigravity conversation history.
Put original Markdown files in ai-chats/.
Verify the files contain your complete messages.
Priority 3 – Demonstration
Record your screen, face and voice.
Demonstrate actual functionality.
Explain your engineering decisions naturally.
Show the genuine AI debugging example.
Priority 4 – Submission
Fill in all four fields.
Verify every link.
Submit before the deadline.
My final advice
There is one thing I want you to prepare for beyond this assignment.
FileSure mentions a 30-minute live technical round where they may ask you to modify your application using AI tools.
You should be able to explain these five things without memorizing code:
How does your search engine work?
Why did you choose Damerau-Levenshtein distance?
How do you prevent irrelevant fuzzy matches?
How does your application distinguish similar companies?
How would you add another search feature if asked?
Your objective is not to demonstrate that AI built your application. Your objective is to demonstrate that you directed, tested and improved an AI-assisted engineering solution.
That distinction can make a significant difference in your evaluation.

### User #14
[Attachment: 1 uploaded image (`alt="Uploaded an image"`), no message text]

### Assistant #14
I can see the issue in your VS Code terminal. Don't worry, your GitHub repository is not broken.
1. Why are you getting this error?
Your terminal shows:
powershell
fatal: pathspec 'ai-chats' did not match any files
Reason: Your project currently does not contain an ai-chats folder. Git cannot add a folder that doesn't exist or contains no files.
Your existing GitHub branch is already up to date.
2. Fix it step by step
Step 1: Create the folder
Run this in your VS Code terminal:
powershell
mkdir ai-chats
Your project structure should become:
text
findora/
│
├── data/
├── dist/
├── node_modules/
├── scripts/
├── src/
├── tests/
│
├── ai-chats/       ← NEW
│
├── .gitignore
├── README.md
├── package.json
└── vite.config.js
Step 2: Put your actual AI conversations inside it
Save your original ChatGPT and Antigravity conversation exports as .md files.
For example:
text
ai-chats/
├── 01-chatgpt-project-planning.md
├── 02-antigravity-development.md
├── 03-search-engineering.md
├── 04-debugging-and-testing.md
└── 05-final-verification.md
These must be genuine, complete, unedited exports. Do not create placeholder conversations.
Step 3: Push to GitHub
After placing the files inside ai-chats, execute:
powershell
git add ai-chats
git status
Check that your Markdown files appear under changes to be committed.
Then:
powershell
git commit -m "docs: add complete AI conversation history"
git push origin main
3. Verify GitHub
Open your public GitHub repository and check that the ai-chats folder is visible and contains the Markdown exports.
4. Important FileSure requirement
Remember, FileSure requires BOTH:
Shareable links to your actual AI conversations.
Complete Markdown exports inside ai-chats/.
One does not replace the other.
My next recommendation: First create the ai-chats folder and export your actual conversations. Then we will verify GitHub and move to Vercel deployment.
You're close to the submission stage. Don't rush the documentation or submit incomplete AI history.

### User #15
Can you give me a full prompt of including AI chats and for integrity? Because one by one chat, chat will be very tough work. So can you give me a full prompt for including chat and create this type of five folder, five files in AI and in under AI chat.

### Assistant #15
Yes. Instead of manually creating five files, we can ask Antigravity to organize your AI conversation exports into a professional ai-chats folder.
However, one important condition: FileSure requires original, complete and unedited AI conversations. Antigravity must not generate imaginary conversations, rewrite chat history, or combine summaries in place of actual transcripts.
1. Final folder structure
I recommend this structure for your Findora project:
text
findora/
│
├── src/
├── data/
├── scripts/
├── tests/
│
├── ai-chats/
│   │
│   ├── 01-project-planning/
│   │   └── chatgpt-planning.md
│   │
│   ├── 02-dataset-analysis/
│   │   └── dataset-analysis.md
│   │
│   ├── 03-frontend-development/
│   │   └── frontend-development.md
│   │
│   ├── 04-search-engineering/
│   │   └── search-debugging.md
│   │
│   ├── 05-testing-and-deployment/
│   │   └── testing-deployment.md
│   │
│   └── README.md
│
├── README.md
├── package.json
├── package-lock.json
├── vite.config.js
└── .gitignore
Five folders, five primary Markdown files and one index README.
2. Full prompt for Antigravity
Copy this entire prompt into your existing Antigravity conversation.
FileSure – AI Conversation Documentation and Integrity Management
TASK: Organize Complete AI Conversation History for FileSure Submission
Act as a Senior Documentation Engineer and Repository Integrity Reviewer.
I am completing the FileSure Company Search take-home assignment.
My project is FINDORA – Intelligent Company Search Platform, built using React, Vite, JavaScript and Fuse.js.
FileSure explicitly requires:
Full, unedited AI conversations.
Shareable links to AI conversations.
Complete Markdown exports (.md).
All AI conversation exports inside a folder named ai-chats in the public GitHub repository.
I want you to organize my actual AI conversation exports professionally.
PART 1: CREATE DIRECTORY STRUCTURE
Inside my existing project root, create:
ai-chats/
Inside it, create these five folders:
01-project-planning/
02-dataset-analysis/
03-frontend-development/
04-search-engineering/
05-testing-and-deployment/
Do not create another React project.
PART 2: ORGANIZE ACTUAL AI CONVERSATIONS
Use the original conversation exports that I provide or that are accessible in the workspace.
Organize them into these files:
01-project-planning/
chatgpt-planning.md
02-dataset-analysis/
dataset-analysis.md
03-frontend-development/
frontend-development.md
04-search-engineering/
search-debugging.md
05-testing-and-deployment/
testing-deployment.md
IMPORTANT: Only place genuine original AI conversation exports into these files.
Do not:
Invent conversations.
Generate artificial user messages.
Recreate conversations from memory.
Rewrite assistant responses.
Summarize original conversations.
Remove unsuccessful attempts.
Remove debugging discussions.
Modify timestamps or message order.
Combine separate conversations into a fabricated transcript.
If original exports are unavailable, leave the relevant file uncreated and report which conversation export is missing.
PART 3: CHAT ORGANIZATION
Categorize actual conversations based on their primary purpose:
01 - Project Planning Assignment understanding, requirements, architecture and technology decisions.
02 - Dataset Analysis Original CSV inspection, field mapping, missing values, duplicate records and dataset validation.
03 - Frontend Development React components, UI/UX, responsive design and frontend implementation.
04 - Search Engineering Fuse.js, Damerau-Levenshtein distance, typo tolerance, previous-name searching, CIN searching and debugging.
05 - Testing and Deployment Unit tests, regression testing, production builds, GitHub, Vercel and submission preparation.
If a conversation contains multiple phases, preserve the entire original conversation in one appropriate file. Do not split or alter its message sequence.
PART 4: CREATE ai-chats/README.md
Create an index README containing:
Project name: FINDORA – Intelligent Company Search.
Assignment: FileSure Company Search.
Purpose of the AI documentation.
List of the five conversation categories.
Actual conversation filenames.
AI tools used.
Instructions for accessing shareable conversation links.
A note that all transcripts are original, complete exports.
Do not claim that a transcript or share link exists unless verified.
PART 5: AI TOOL TRANSPARENCY
Document the actual AI tools used.
Potential tools include:
ChatGPT.
Antigravity.
GitHub Copilot, if used.
Do not claim that an AI tool was used unless its actual conversation history is available.
Preserve each tool's original conversation format and content.
PART 6: INTEGRITY VERIFICATION
After organizing the files:
Check every Markdown file.
Verify that original user messages are present.
Verify that original AI responses are present.
Check that messages have not been modified.
Identify missing conversation exports.
Check for duplicate exports.
Confirm that all files use the .md extension.
Verify the complete folder structure.
Generate a report listing verified and missing conversations.
Do not treat an empty placeholder file as a completed conversation export.
PART 7: GITHUB PREPARATION
Check whether ai-chats is included in .gitignore.
If ignored, explain the reason and recommend the minimum necessary correction.
Do not delete other ignore rules.
Do not push anything to GitHub without my approval.
PART 8: FINAL REPORT
Provide:
Created folders.
Created Markdown files.
Original conversation exports successfully organized.
Missing conversation exports.
Verified shareable links.
Integrity verification results.
Files requiring manual export.
Commands for committing the documentation.
IMPORTANT FINAL RULE:
FileSure requires actual, unedited AI conversation history.
Never manufacture, reconstruct, summarize or fabricate AI conversations to make the documentation appear complete.
Preserve the authenticity and integrity of the submission.
3. Important: What Antigravity cannot automatically do
There is one limitation you should understand.
Antigravity cannot automatically access every conversation from your ChatGPT account just because you give it this prompt.
You must obtain the original exports.
For ChatGPT:
Open the actual conversation.
Use Share to generate its shareable link.
Use a chat-export browser extension to export the complete Markdown conversation.
Save the original .md export.
For Antigravity:
Open the actual development conversation.
Use its available conversation export functionality.
Save the original conversation history.
Then Antigravity can organize those files into the five folders.
4. Final Git commands
Once the original exports have been organized:
powershell
git add ai-chats
git status
git commit -m "docs: add original AI conversation exports"
git push origin main
Verify the files on GitHub after pushing.
My recommendation
Your AI documentation is part of your engineering evidence, not just an administrative requirement.
Never sacrifice authenticity to make the repository look professional.
First run the prompt in Antigravity. Share its final integrity report with me, and I'll help you check whether the AI documentation meets FileSure's submission requirements.
If you want, I can:
Get full prompt to organize AI chats
Generate prompt for verifying AI chat integrity
Create prompt for producing ai-chats README.md
