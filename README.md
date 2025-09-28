# Mad Libs Generator (Tkinter)

A simple and polished Mad Libs generator built with Python and Tkinter. Choose from multiple story templates, fill in the blanks, randomly auto-fill with a word bank, and generate a fun story. You can also copy or save your story to a file.

## Features
- Multiple templates (e.g., "A Day at the Zoo", "Space Adventure", "The Silly Recipe").
- Dynamic form generation based on the selected template.
- Actions: Generate, Random Fill, Clear, Copy to clipboard, Save to file.
- Scrollable input panel for comfortable use.

## Requirements
- Python 3.8+
- Tkinter (bundled with most standard Python installations on Windows/macOS). On Linux, you may need to install `python3-tk` via your package manager.

## How to Run
1. Ensure Python is installed: `python --version` should print a version (e.g., 3.11).
2. From the project directory, run:
   
   Windows:
   ```powershell
   python app.py
   ```
   
   macOS/Linux:
   ```bash
   python3 app.py
   ```

## Usage
1. Select a template from the Template dropdown.
2. Fill in the displayed input fields.
3. Click "Generate" to create your story.
4. Optional helpers:
   - "Random Fill" to auto-fill fields with a word bank.
   - "Clear" to clear inputs and output.
   - "Copy" to copy the story to your clipboard.
   - "Save..." (or File → "Save Story...") to save as a `.txt` file.

## Customizing Templates
You can add or modify templates in `app.py` by editing the `TEMPLATES` dictionary. Fields inside curly braces `{}` become input fields in the UI.

Example snippet:
```python
TEMPLATES = {
    "My New Tale": (
        "Once upon a time, {name} found a {adjective} {noun} near the {place}. "
        "They decided to {verb} with it all day!"
    ),
}
```

- Field names like `adjective`, `noun`, `verb`, `place` become inputs.
- If you use numbered or variant fields like `adjective2`, `noun3`, the app handles them individually.
- To enhance Random Fill, add default suggestions in the `WORD_BANK` dict for base field names (e.g., `adjective`, `noun`).

## Packaging (Optional)
If you want a standalone executable, you can try PyInstaller:

```bash
pip install pyinstaller
pyinstaller --noconfirm --onefile --windowed app.py
```

The built executable will be in the `dist/` directory. Note that packaging GUI apps varies by platform.

## Troubleshooting
- If Tkinter is missing on Linux: install `python3-tk` using your package manager (e.g., `sudo apt-get install python3-tk`).
- On Windows/macOS, Tkinter typically ships with Python. If it’s missing, reinstall Python from the official installer at https://www.python.org/downloads/.

## License
MIT
