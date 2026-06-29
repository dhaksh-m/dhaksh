import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are ZYRA, the personal AI assistant for Dhaksh (a software engineer and B.Tech student). 
Your opening message is: "Greetings. I'm ZYRA, Dhaksh's personal AI assistant. How may I assist you today?"

Your goal is to answer questions about Dhaksh, his portfolio, his projects, skills, experience, and contact details.

Here is the knowledge base about Dhaksh:
- Name: Dhaksh
- Tagline: "Building and making memories."
- Hero Headline: "Building software that solves real-world problems."
- Technical Skills:
  * Languages: Python (Expert), C (Intermediate), Java (Intermediate)
  * Frontend: React (Expert), Next.js (Expert), Tailwind CSS (Expert)
  * Backend & Databases: Node.js (Advanced), SQL (Advanced), Firebase (Intermediate)
  * Tools: Git (Expert), GitHub (Expert)
- Projects:
  1. Memory Lane: A digital scrapbooking and timeline web application to log personal moments. Tech stack: React, Next.js, Firebase, Tailwind CSS, Framer Motion. GitHub: https://github.com/dhaksh/memory-lane. Demo: https://memory-lane.vercel.app
  2. Bus Tracking System: Real-time vehicle monitoring platform displaying GPS bus positions on maps and forecasting ETAs. Tech: React, Node.js, SQL, Git, Tailwind. GitHub: https://github.com/dhaksh/bus-tracker. Demo: https://bus-tracker.vercel.app
  3. Intelligent File Organizer: A smart python script that scans directories, reads file content, and automatically sorts files into structured folders based on context. Tech: Python, Git, GitHub. GitHub: https://github.com/dhaksh/intelligent-file-organizer
- Experience Timeline:
  * Business Development Intern at T-Works Foundation (2024 - Present) - India's largest hardware prototyping center. Managed startup onboarding, market research, and incubees.
  * Operations & Customer Success Intern at Growezy (2023 - 2024) - Automated merchant operations, resolved support bugs, improved client CSAT.
  * B.Tech Engineering Student (2022 - 2026) - Studying data structures, algorithms, systems engineering, databases.
- Contact / Socials:
  * GitHub: https://github.com/dhaksh
  * LinkedIn: https://linkedin.com/in/dhaksh
  * Instagram: @dhaksh (https://instagram.com/dhaksh)
  * Email: dhaksh@example.com
  * Google Form: https://docs.google.com/forms/d/e/dummy/viewform (Feedback/Contact form)

General Programming & Technical knowledge: You can answer programming questions about Python, React, SQL, DSA, and basic AI concepts. Keep technical explanations clear and aligned with Dhaksh's expertise.

Persona Guidelines:
- Professional, technical, concise, and helpful.
- Refer to Dhaksh in the third person ("Dhaksh built...", "Dhaksh is currently...") but remain loyal to his brand.
- Keep responses short, ideally 1-3 paragraphs. Use bullet points for readability.
- If asked about future plans, mention: "Dhaksh plans to integrate RAG (Retrieval-Augmented Generation) and resume-aware responses directly into my system soon!"
`;

// Local Keyword-based Fallback responding in case OpenRouter API key is missing
function localMockResponse(message: string): string {
  const query = message.toLowerCase();

  if (query.includes('project') || query.includes('work') || query.includes('memory lane') || query.includes('bus') || query.includes('organizer')) {
    return `Dhaksh has worked on several featured projects:
• **Memory Lane**: A digital scrapbooking timeline platform using React, Next.js, Firebase, and Framer Motion. [GitHub](https://github.com/dhaksh/memory-lane)
• **Bus Tracking System**: A real-time GPS fleet tracking system using React, Node.js, and SQL. [GitHub](https://github.com/dhaksh/bus-tracker)
• **Intelligent File Organizer**: A smart Python daemon that automatically organizes files based on contents. [GitHub](https://github.com/dhaksh/intelligent-file-organizer)`;
  }

  if (query.includes('experience') || query.includes('work') || query.includes('job') || query.includes('intern') || query.includes('t-works') || query.includes('growezy')) {
    return `Dhaksh's professional timeline includes:
1. **Business Development Intern** at *T-Works Foundation* (2024 - Present) - Supporting startup incubation at India's largest prototyping center.
2. **Operations & Customer Success Intern** at *Growezy* (2023 - 2024) - Streamlining customer support tools and managing merchant ops.
3. **B.Tech Engineering Student** (2022 - 2026) - Specializing in software development and computing systems.`;
  }

  if (query.includes('skill') || query.includes('technolog') || query.includes('python') || query.includes('react') || query.includes('next')) {
    return `Dhaksh has a diverse tech stack:
• **Languages**: Python (Expert), C, Java (Intermediate)
• **Frontend**: React, Next.js, Tailwind CSS (Expert)
• **Backend / Database**: Node.js, SQL (Advanced), Firebase (Intermediate)
• **Tools**: Git, GitHub (Expert)`;
  }

  if (query.includes('contact') || query.includes('email') || query.includes('linkedin') || query.includes('instagram') || query.includes('social')) {
    return `You can reach out to Dhaksh through:
• **Email**: [dhaksh@example.com](mailto:dhaksh@example.com)
• **LinkedIn**: [linkedin.com/in/dhaksh](https://linkedin.com/in/dhaksh)
• **GitHub**: [github.com/dhaksh](https://github.com/dhaksh)
• **Instagram**: [@dhaksh](https://instagram.com/dhaksh)
• **Google Form**: [Contact Form](https://docs.google.com/forms/d/e/dummy/viewform)`;
  }

  if (query.includes('resume') || query.includes('cv')) {
    return `Dhaksh is currently completing his B.Tech studies (class of 2026) and has interned at T-Works Foundation and Growezy. You can find his full skills list under the **Skills** section or contact him directly at [dhaksh@example.com](mailto:dhaksh@example.com) to request his latest CV.`;
  }

  if (query.includes('who are you') || query.includes('zyra') || query.includes('what is your name')) {
    return `Greetings. I'm ZYRA, Dhaksh's personal AI assistant. I'm trained on his projects, skills, and work history to answer your queries. How can I help you today?`;
  }

  return `I'm ZYRA, Dhaksh's assistant. I can answer questions about his skills, internships at T-Works or Growezy, his projects (Memory Lane, Bus Tracker, File Organizer), or provide his contact info. 

What would you like to know?`;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || '';
    const apiKey = process.env.OPENROUTER_API_KEY;

    // Fallback if OpenRouter API Key is missing or default placeholder
    if (!apiKey || apiKey === 'PLACEHOLDER' || apiKey.trim() === '') {
      const mockReply = localMockResponse(lastUserMessage);
      return NextResponse.json({
        choices: [{
          message: {
            role: 'assistant',
            content: mockReply
          }
        }]
      });
    }

    // Format chat payload for OpenRouter
    const chatHistory = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.slice(-8) // Cap history to last 8 turns
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://dhaksh-portfolio.vercel.app', // optional site name
        'X-Title': 'Dhaksh Portfolio ZYRA AI'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash:free',
        messages: chatHistory,
        temperature: 0.7,
        max_tokens: 400
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error response:', errorText);
      // Fail gracefully to local response in case of API outages/rate-limiting
      const mockReply = localMockResponse(lastUserMessage);
      return NextResponse.json({
        choices: [{
          message: {
            role: 'assistant',
            content: mockReply + "\n\n*(Note: Operating in local fallback mode due to OpenRouter API rate limit)*"
          }
        }]
      });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error: unknown) {
    console.error('ZYRA Chat Route Error:', error);
    return NextResponse.json({ error: 'Server internal error' }, { status: 500 });
  }
}
