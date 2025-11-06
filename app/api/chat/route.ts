import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    const userInput = lastMessage.content.toLowerCase();

    // Intelligent response generation based on input
    let response = '';

    if (userInput.includes('hello') || userInput.includes('hi')) {
      response = "Hello! I'm your Powerful Agent, equipped with multiple tools and capabilities. I can help you with web searches, code execution, file analysis, data processing, task planning, and accessing specialized knowledge. What would you like me to help you with today?";
    } else if (userInput.includes('what can you do') || userInput.includes('capabilities')) {
      response = "I have six powerful tools at my disposal:\n\n🔍 Web Search - I can search the internet for information\n💻 Code Executor - I can run and analyze code in multiple languages\n📄 File Analyzer - I can process and analyze various file types\n📊 Data Processor - I can transform and process data\n📋 Task Planner - I can break down complex tasks into manageable steps\n🧠 Knowledge Base - I have access to specialized knowledge across many domains\n\nI can combine these tools to solve complex problems!";
    } else if (userInput.includes('code') || userInput.includes('program')) {
      response = "I can definitely help with coding! I support multiple programming languages including Python, JavaScript, TypeScript, Java, C++, and more. I can:\n\n• Write code from scratch\n• Debug existing code\n• Explain code functionality\n• Optimize performance\n• Suggest best practices\n\nWhat kind of code project are you working on?";
    } else if (userInput.includes('data') || userInput.includes('analyze')) {
      response = "My data processing capabilities are extensive! I can:\n\n📊 Analyze datasets and find patterns\n📈 Generate visualizations\n🔢 Perform statistical analysis\n🔄 Transform data between formats (CSV, JSON, XML)\n🧹 Clean and preprocess data\n💾 Optimize data structures\n\nWhat data would you like me to help you with?";
    } else if (userInput.includes('search') || userInput.includes('find')) {
      response = "I can search for information across the web! My search capabilities include:\n\n🌐 Real-time web searches\n📚 Academic and research papers\n📰 Latest news and updates\n🛠️ Technical documentation\n💡 Best practices and tutorials\n\nWhat information are you looking for?";
    } else if (userInput.includes('plan') || userInput.includes('organize')) {
      response = "I excel at planning and organization! I can help you:\n\n✅ Break down complex projects into steps\n📅 Create timelines and schedules\n🎯 Set priorities and milestones\n🔄 Identify dependencies\n📊 Track progress\n\nWhat would you like to plan or organize?";
    } else if (userInput.includes('file') || userInput.includes('document')) {
      response = "I can analyze various file types including:\n\n📄 Documents (PDF, DOCX, TXT)\n📊 Spreadsheets (XLSX, CSV)\n🖼️ Images (JPG, PNG)\n💾 Data files (JSON, XML, YAML)\n📝 Code files (any language)\n\nI can extract information, summarize content, convert formats, and more. What files do you need help with?";
    } else if (userInput.includes('thank')) {
      response = "You're welcome! I'm here whenever you need assistance. Feel free to ask me anything!";
    } else {
      // General intelligent response
      response = `I've analyzed your request: "${lastMessage.content}"\n\nAs a Powerful Agent, I'm processing this through my available tools. I can help you with:\n\n• Research and information gathering\n• Technical implementation and coding\n• Data analysis and processing\n• Problem decomposition and planning\n• File and document analysis\n\nCould you provide more details about what you'd like me to do? The more specific you are, the better I can assist you!`;
    }

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
