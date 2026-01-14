# WeeklyBeats Media Keys

A userscript that enables system media key controls for the [WeeklyBeats](https://weeklybeats.com) audio player.

## Features

- Control playback with your keyboard's media keys (F7/F8 on Mac, media buttons on Windows/Linux)
- See track and artist info in your system's Now Playing interface
- Works with Control Center, lock screen controls, and Touch Bar on macOS

## Installation

### 1. Install a Userscript Manager

Choose one of these browser extensions:
- [Tampermonkey](https://www.tampermonkey.net/) (recommended - works on Chrome, Firefox, Safari, Edge)
- [Violentmonkey](https://violentmonkey.github.io/) (lightweight alternative)

### 2. Install the Script

1. Click on the Tampermonkey icon in your browser
2. Select "Create a new script"
3. Delete the default template
4. Copy and paste the entire script from `weeklybeats-media-keys.user.js`
5. Save (File → Save or Ctrl/Cmd+S)

### 3. Visit WeeklyBeats

Navigate to [weeklybeats.com/music](https://weeklybeats.com/music) and start playing a track. Your media keys should now work!

## Compatibility

| Platform | Status |
|----------|--------|
| macOS | ✅ Full support |
| Windows | ✅ Full support |
| Linux | ✅ Most desktop environments |

**Browsers:** Chrome, Firefox, Safari, Edge (any browser supporting the Media Session API)

## Usage

Once installed, the script runs automatically on WeeklyBeats. Use your system's media controls:

- **macOS:** F7 (previous), F8 (next), or Touch Bar controls
- **Windows:** Dedicated media keys on keyboard
- **Linux:** Media keys (varies by desktop environment)

Track information appears in:
- Control Center / System tray
- Lock screen
- Notification widgets

## How It Works

The script uses the [Media Session API](https://developer.mozilla.org/en-US/docs/Web/API/Media_Session_API) to connect the WeeklyBeats audio player to your operating system's media controls. When you press a media key, the script clicks the corresponding next/previous button on the page.

## Troubleshooting

**Media keys not working?**
- Make sure the script is enabled in Tampermonkey
- Check that you're on weeklybeats.com (the script only runs there)
- Try refreshing the page
- Verify your browser supports the Media Session API

**Track info not showing?**
- This is cosmetic only - media keys will still work
- Some browsers/OSes have limited metadata support

## Privacy & Security

This script:
- ✅ Only runs on weeklybeats.com
- ✅ Requires no special permissions
- ✅ Makes no network requests
- ✅ Collects no data
- ✅ Source code is fully visible and auditable

## Contributing

Found a bug or have a suggestion? Feel free to open an issue or submit a pull request!

## License

MIT License - feel free to modify and share!