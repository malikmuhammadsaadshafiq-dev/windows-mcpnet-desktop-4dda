export type ToolParam = {
  name: string
  type: string
  required: boolean
  description: string
}

export type MCPTool = {
  id: string
  name: string
  category: string
  description: string
  params: ToolParam[]
  returns: string
  example: string
}

export const CATEGORIES = ['All', 'Input', 'Vision', 'System', 'Accessibility', 'Clipboard']

export const tools: MCPTool[] = [
  {
    id: 'click_at',
    name: 'click_at',
    category: 'Input',
    description: 'Click the mouse at the specified screen coordinates.',
    params: [
      { name: 'x', type: 'number', required: true, description: 'X coordinate in pixels' },
      { name: 'y', type: 'number', required: true, description: 'Y coordinate in pixels' },
      { name: 'button', type: '"left" | "right" | "middle"', required: false, description: 'Mouse button (default: "left")' },
      { name: 'double', type: 'boolean', required: false, description: 'Double-click (default: false)' },
    ],
    returns: '{ success: boolean, x: number, y: number }',
    example: '{\n  "x": 832,\n  "y": 445,\n  "button": "left"\n}',
  },
  {
    id: 'type_text',
    name: 'type_text',
    category: 'Input',
    description: 'Type text into the focused window, simulating real keystrokes.',
    params: [
      { name: 'text', type: 'string', required: true, description: 'Text to type' },
      { name: 'delay_ms', type: 'number', required: false, description: 'Delay between keystrokes in ms (default: 30)' },
    ],
    returns: '{ success: boolean, chars_typed: number }',
    example: '{\n  "text": "Hello, World!",\n  "delay_ms": 50\n}',
  },
  {
    id: 'key_press',
    name: 'key_press',
    category: 'Input',
    description: 'Send a keyboard shortcut or special key combination.',
    params: [
      { name: 'key', type: 'string', required: true, description: 'Key or shortcut (e.g. "ctrl+s", "enter", "alt+f4")' },
    ],
    returns: '{ success: boolean, key: string }',
    example: '{\n  "key": "ctrl+s"\n}',
  },
  {
    id: 'scroll_at',
    name: 'scroll_at',
    category: 'Input',
    description: 'Scroll the mouse wheel at the specified position.',
    params: [
      { name: 'x', type: 'number', required: true, description: 'X coordinate' },
      { name: 'y', type: 'number', required: true, description: 'Y coordinate' },
      { name: 'delta', type: 'number', required: true, description: 'Scroll amount (positive = down, negative = up)' },
    ],
    returns: '{ success: boolean }',
    example: '{\n  "x": 640,\n  "y": 400,\n  "delta": 3\n}',
  },
  {
    id: 'drag_to',
    name: 'drag_to',
    category: 'Input',
    description: 'Click and drag from one position to another.',
    params: [
      { name: 'from_x', type: 'number', required: true, description: 'Start X' },
      { name: 'from_y', type: 'number', required: true, description: 'Start Y' },
      { name: 'to_x', type: 'number', required: true, description: 'End X' },
      { name: 'to_y', type: 'number', required: true, description: 'End Y' },
      { name: 'duration_ms', type: 'number', required: false, description: 'Drag duration (default: 500)' },
    ],
    returns: '{ success: boolean }',
    example: '{\n  "from_x": 200,\n  "from_y": 150,\n  "to_x": 800,\n  "to_y": 450\n}',
  },
  {
    id: 'screenshot',
    name: 'screenshot',
    category: 'Vision',
    description: 'Capture a screenshot of the entire screen or a specific window.',
    params: [
      { name: 'window_title', type: 'string', required: false, description: 'Capture only this window (optional)' },
      { name: 'format', type: '"png" | "jpeg"', required: false, description: 'Image format (default: "png")' },
    ],
    returns: '{ image_base64: string, width: number, height: number, format: string }',
    example: '{\n  "window_title": "Notepad",\n  "format": "png"\n}',
  },
  {
    id: 'find_image',
    name: 'find_image',
    category: 'Vision',
    description: 'Find a template image on screen and return its coordinates.',
    params: [
      { name: 'template_base64', type: 'string', required: true, description: 'Base64-encoded template to search for' },
      { name: 'threshold', type: 'number', required: false, description: 'Match confidence 0-1 (default: 0.85)' },
    ],
    returns: '{ found: boolean, x?: number, y?: number, confidence: number }',
    example: '{\n  "template_base64": "iVBORw0KG...",\n  "threshold": 0.9\n}',
  },
  {
    id: 'get_window_tree',
    name: 'get_window_tree',
    category: 'Accessibility',
    description: 'Get the UI Automation accessibility tree for a window or the desktop.',
    params: [
      { name: 'window_title', type: 'string', required: false, description: 'Target window title filter' },
      { name: 'depth', type: 'number', required: false, description: 'Max tree depth to traverse (default: 5)' },
    ],
    returns: '{ tree: UIElement[] }',
    example: '{\n  "window_title": "Calculator",\n  "depth": 3\n}',
  },
  {
    id: 'wait_for_element',
    name: 'wait_for_element',
    category: 'Accessibility',
    description: 'Wait until a UI element matching the selector appears.',
    params: [
      { name: 'name', type: 'string', required: true, description: 'Element name or label to wait for' },
      { name: 'control_type', type: 'string', required: false, description: 'UIA control type (e.g. "Button", "Edit")' },
      { name: 'timeout_ms', type: 'number', required: false, description: 'Timeout in ms (default: 10000)' },
    ],
    returns: '{ found: boolean, element?: UIElement }',
    example: '{\n  "name": "Save",\n  "control_type": "Button",\n  "timeout_ms": 5000\n}',
  },
  {
    id: 'focus_window',
    name: 'focus_window',
    category: 'Accessibility',
    description: 'Bring a window to the foreground and give it input focus.',
    params: [
      { name: 'title', type: 'string', required: true, description: 'Window title to focus (partial match)' },
    ],
    returns: '{ success: boolean, window_title: string }',
    example: '{\n  "title": "Notepad"\n}',
  },
  {
    id: 'run_powershell',
    name: 'run_powershell',
    category: 'System',
    description: 'Execute a PowerShell script and capture stdout/stderr.',
    params: [
      { name: 'script', type: 'string', required: true, description: 'PowerShell script to execute' },
      { name: 'timeout_ms', type: 'number', required: false, description: 'Execution timeout in ms (default: 30000)' },
    ],
    returns: '{ stdout: string, stderr: string, exit_code: number }',
    example: '{\n  "script": "Get-Process | Where-Object { $_.CPU -gt 10 } | ConvertTo-Json"\n}',
  },
  {
    id: 'list_processes',
    name: 'list_processes',
    category: 'System',
    description: 'List all running processes with resource usage metrics.',
    params: [
      { name: 'filter', type: 'string', required: false, description: 'Filter processes by name (optional)' },
    ],
    returns: '{ processes: ProcessInfo[] }',
    example: '{\n  "filter": "chrome"\n}',
  },
  {
    id: 'get_clipboard',
    name: 'get_clipboard',
    category: 'Clipboard',
    description: 'Read the current clipboard contents.',
    params: [],
    returns: '{ text: string, format: string }',
    example: '{}',
  },
  {
    id: 'set_clipboard',
    name: 'set_clipboard',
    category: 'Clipboard',
    description: 'Write text to the Windows clipboard.',
    params: [
      { name: 'text', type: 'string', required: true, description: 'Text to write to clipboard' },
    ],
    returns: '{ success: boolean }',
    example: '{\n  "text": "Copied by AI"\n}',
  },
]
