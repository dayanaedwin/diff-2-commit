# diff-2-commit

An AI-powered tool that generates conventional commit messages from your git diff using Groq LLaMA. Paste a diff, get a clean commit message — no more "fix stuff" commits.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- [Groq API](https://console.groq.com) — LLaMA 3.3 70B
- [Tailwind CSS](https://tailwindcss.com)

## Getting Started

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file and add your Groq API key:

```bash
GROQ_API_KEY=your_groq_api_key_here
```

Get a free key at [console.groq.com](https://console.groq.com).

3. Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Run `git diff` or `git diff --staged` in your terminal
2. Copy the output and paste it into the app
3. Click **Generate Commit Message**
4. Copy the result and use it in your commit
