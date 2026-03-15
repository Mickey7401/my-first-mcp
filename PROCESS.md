# PROCESS

## What I Built

For this project, I built a simple MCP server called `my-first-mcp`. The server connects to Claude Code and includes two working tools: `save_snippet` and `list_snippets`.

The `save_snippet` tool lets Claude save a code snippet into a file inside the `~/snippets/` folder. The `list_snippets` tool reads that folder and shows what snippets have already been saved.

## My Process

I started by creating a new Node.js project folder and initializing it with `npm init -y`. After that, I installed the MCP SDK and created my main server file.

Then I set up the tools so Claude Code could call them. One of the main things I had to learn was how the MCP server communicates through stdio and how Claude registers the server using the `claude mcp add` command.

After that, I tested the server by asking Claude Code to save a JavaScript snippet. Once I saw the file appear in the `~/snippets/` folder, I knew the tool was working. I also tested `list_snippets` to make sure it could read the folder and return the saved files.

## Challenges

One challenge was understanding the setup process between the local server and Claude Code. At first, the project felt confusing because there were a few moving parts: Node.js, the MCP SDK, the tool registration, and the Claude CLI connection.

Another challenge was making sure the file saving worked correctly and that the paths matched what I expected on my computer.

## What I Learned

This project helped me understand how MCP works in a real way instead of just reading about it. I learned that MCP lets AI tools connect to custom functions and local workflows, which makes the AI much more useful.

I also learned how important testing is. It was not enough to just write the code — I had to make sure the full loop worked: registering the server, showing the tools, calling the tool, and confirming the file was actually created.

## Reflection

Overall, this project helped me understand how AI tools can connect to custom developer workflows. It was a good introduction to building something simple but functional. If I continued this project, I would add more features like deleting snippets, tagging snippets, or searching by file name.