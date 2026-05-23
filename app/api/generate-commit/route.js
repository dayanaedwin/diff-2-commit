import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

console.log(process.env.GROQ_API_KEY)

export async function POST(request) { // In Next.js, the function name = HTTP method
    const { diff } = await request.json();

    if (!diff || diff.trim() === "") {
        return Response.json(
            { error: "No diff provided" },
            { status: 400 }
        );
    }

    try {
        const response = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: `You are an expert developer who writes clean, precise git commit messages.
          
Always follow Conventional Commits format:
- feat: new feature
- fix: bug fix  
- refactor: code restructure without behavior change
- docs: documentation changes
- style: formatting changes
- test: adding tests
- chore: maintenance tasks

Rules:
1. First line: type(scope): short description (max 72 chars)
2. Leave one blank line
3. Then 2-3 bullet points explaining WHAT changed and WHY
4. Be specific, not vague
5. Use present tense ("add feature" not "added feature")

Return ONLY the commit message. No explanation, no markdown, no extra text.`
                },
                {
                    role: "user",
                    content: `Generate a commit message for this git diff:\n\n${diff}`
                }
            ],
            max_tokens: 300,
            temperature: 0.3
        });

        const commitMessage = response.choices[0].message.content.trim();
        return Response.json({ commitMessage });

    } catch (error) {
        console.error("OpenAI error:", error);
        return Response.json(
            { error: "Failed to generate commit message", detail: error?.message },
            { status: 500 }
        );
    }
}