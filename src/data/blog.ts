export type BlogPost = {
  slug: string
  title: string
  date: string
  author: string
  authorRole: string
  summary: string
  readTime: number
  sections: { heading?: string; body?: string; code?: string; lang?: string }[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'introducing-windows-mcp-net',
    title: 'Introducing Windows-MCP.Net: Desktop Automation for AI Agents',
    date: '2024-02-19',
    author: 'Aleksei Voronov',
    authorRole: 'Core maintainer',
    summary: 'Today we release Windows-MCP.Net — a .NET MCP server that gives Claude and other AI agents direct, native control over Windows desktops.',
    readTime: 6,
    sections: [
      {
        body: 'Windows-MCP.Net started as a weekend experiment: could we let Claude navigate a real Windows desktop without any screen-sharing or manual intervention? After six weeks of iteration, the answer is yes — and it works far better than expected.',
      },
      {
        heading: 'What is the Model Context Protocol?',
        body: 'MCP is an open protocol from Anthropic that lets language models connect to external tools and data sources via a standardized interface. Instead of brittle prompt engineering, you define tool schemas once and the model calls them directly.',
      },
      {
        heading: 'Why .NET?',
        body: 'Windows desktop automation at the Win32 level is difficult from interpreted languages. By writing the MCP server in .NET 8, we get direct access to System.Windows.Automation for the UIA accessibility tree, native SendInput for reliable keystroke injection, and P/Invoke for anything without managed bindings. The result: type 200 characters per second, click within 1px accuracy, traverse windows with thousands of accessibility nodes.',
      },
      {
        heading: 'Try it now',
        code: 'dotnet tool install -g windows-mcp-net',
        lang: 'powershell',
      },
    ],
  },
  {
    slug: 'building-reliable-automation-sequences',
    title: 'Building Reliable Automation Sequences with wait_for_element',
    date: '2024-03-30',
    author: 'Theodora Kasprzak',
    authorRole: 'Staff engineer',
    summary: 'Flaky automation comes from timing issues. The wait_for_element tool eliminates that entire class of bugs by polling the accessibility tree instead of sleeping.',
    readTime: 4,
    sections: [
      {
        body: 'The most common failure mode in desktop automation is "element not found" — you click a button, a dialog appears, and your next action fires before it has rendered.',
      },
      {
        heading: 'The naive approach',
        code: 'click_at 640 400\nStart-Sleep -Milliseconds 500\ntype_text "Hello"',
        lang: 'powershell',
      },
      {
        body: 'This is fragile. On a loaded machine the dialog might take 1.2 seconds. On a fast SSD it appears in 80ms. Your fixed sleep is simultaneously too slow and too fast.',
      },
      {
        heading: 'wait_for_element to the rescue',
        code: '{\n  "name": "wait_for_element",\n  "arguments": {\n    "name": "File name:",\n    "control_type": "Edit",\n    "timeout_ms": 8000\n  }\n}',
        lang: 'json',
      },
      {
        body: 'The tool polls the UIA tree at 50ms intervals, returning the moment the element appears. No arbitrary sleeps, no race conditions.',
      },
    ],
  },
  {
    slug: 'powershell-integration-deep-dive',
    title: 'PowerShell Integration: When Clicks Are Not Enough',
    date: '2024-04-29',
    author: 'Aleksei Voronov',
    authorRole: 'Core maintainer',
    summary: 'run_powershell extends what AI agents can accomplish beyond point-and-click. Here is how to use it safely and effectively.',
    readTime: 5,
    sections: [
      {
        body: 'Desktop automation through clicks is powerful but sometimes the right tool is a PowerShell command. The run_powershell tool bridges both worlds.',
      },
      {
        heading: 'Basic usage',
        code: '{\n  "name": "run_powershell",\n  "arguments": {\n    "script": "Get-Process | Where-Object { $_.CPU -gt 10 } | Select-Object Name, CPU, Id | ConvertTo-Json"\n  }\n}',
        lang: 'json',
      },
      {
        heading: 'Safety considerations',
        body: 'PowerShell has full system access. When using run_powershell: run Claude Desktop in a restricted Windows account for untrusted workflows, use PowerShell Constrained Language Mode to limit dangerous cmdlets, and review scripts the model constructs before approving execution in sensitive environments.',
      },
    ],
  },
]
