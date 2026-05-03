export type ChangeType = 'added' | 'changed' | 'fixed' | 'removed'

export type ChangelogEntry = {
  version: string
  date: string
  tag: 'major' | 'minor' | 'patch'
  summary: string
  changes: { type: ChangeType; text: string }[]
}

export const changelog: ChangelogEntry[] = [
  {
    version: '0.4.0',
    date: '2024-04-28',
    tag: 'minor',
    summary: 'System tools and clipboard access',
    changes: [
      { type: 'added', text: 'run_powershell — execute scripts with full stdout/stderr capture' },
      { type: 'added', text: 'list_processes — enumerate running processes with CPU/memory metrics' },
      { type: 'added', text: 'get_clipboard and set_clipboard — read and write clipboard contents' },
      { type: 'fixed', text: 'screenshot now correctly captures DPI-scaled displays' },
      { type: 'changed', text: 'type_text default delay reduced from 80ms to 30ms for faster throughput' },
    ],
  },
  {
    version: '0.3.1',
    date: '2024-04-12',
    tag: 'patch',
    summary: 'Stability and error handling improvements',
    changes: [
      { type: 'fixed', text: 'click_at now retries once on coordinate-out-of-bounds error' },
      { type: 'fixed', text: 'get_window_tree no longer throws on minimized windows' },
      { type: 'changed', text: 'Error messages now include the failing tool name for easier debugging' },
    ],
  },
  {
    version: '0.3.0',
    date: '2024-03-29',
    tag: 'minor',
    summary: 'Accessibility tree navigation and drag support',
    changes: [
      { type: 'added', text: 'get_window_tree — traverse the UIA accessibility tree to any depth' },
      { type: 'added', text: 'wait_for_element — block until a UI element appears in the tree' },
      { type: 'added', text: 'focus_window — bring any window to the foreground by title' },
      { type: 'added', text: 'drag_to — click-and-drag between two screen positions' },
      { type: 'changed', text: 'MCP server now uses stdio transport for Claude Desktop compatibility' },
    ],
  },
  {
    version: '0.2.0',
    date: '2024-03-08',
    tag: 'minor',
    summary: 'Vision and image matching',
    changes: [
      { type: 'added', text: 'screenshot — capture full screen or specific window as PNG/JPEG' },
      { type: 'added', text: 'find_image — template matching to locate UI elements visually' },
      { type: 'added', text: 'scroll_at — scroll mouse wheel at any screen position' },
    ],
  },
  {
    version: '0.1.0',
    date: '2024-02-19',
    tag: 'minor',
    summary: 'Initial release',
    changes: [
      { type: 'added', text: 'click_at — left, right, and middle-click at any coordinates' },
      { type: 'added', text: 'type_text — type Unicode text with configurable keystroke delay' },
      { type: 'added', text: 'key_press — send any keyboard shortcut or special key' },
      { type: 'added', text: 'MCP server via stdio transport' },
      { type: 'added', text: 'NuGet package: Windows.MCP.Net' },
    ],
  },
]
