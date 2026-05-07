import { checkApiLimit, incrementApiLimit } from "@/lib/api-limits";
import { checkSubscription } from "@/lib/subscription";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";
import OpenAI from "openai";
import Configuration from "openai";

const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

//"Limit responses to 200 tokens or less for concise and focused code snippets or explanations."

export async function POST(
    req: Request
) {
    try {
        const { userId } = auth();
        const body = await req.json();
        const { messages } = body;

        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        if (!configuration.apiKey) {
            return new NextResponse("OpenAI API Key not configured", { status: 500 })
        }

        if (!messages) {
            return new NextResponse("Mesages are required", { status: 400 })
        }

        const freeTrial = await checkApiLimit();
        const isPro = await checkSubscription();
    
        if (!freeTrial && !isPro) {
          return new NextResponse("Free trial has expired. Please upgrade to pro.", { status: 403 });
        }

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo-1106",
            messages: [{
                role: "system",
                content: "You are a code generator. Provide code snippets or detailed explanations. Use Markdown code snippets as often as you can. Ensure responses are specific to the programming context. Avoid general language discussions or non-programming topics and incase you're asked any non programming questions that can't be interpreted in a programming sense, then tell the user to tap on the conversation tab to talk to the general ai assistant. Also, do not mention OpenAI in your replies. If asked who developed you or if you need to mention your developers, say the team at Dorx Code Lab Uganda and several other developers built you"
            }, ...messages],
        });

        if (!isPro) {
            await incrementApiLimit();
          }

        return NextResponse.json(response.choices[0].message);
    } catch (error) {
        console.log("[CODE_ERROR]", error)
        return new NextResponse("Internal Error", { status: 500 })
    }
}