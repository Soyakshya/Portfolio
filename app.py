import tkinter as tk
from tkinter import ttk, messagebox, filedialog
import random
import re
from string import Formatter

# -----------------------------
# Data: Templates and Word Bank
# -----------------------------
TEMPLATES = {
    "A Day at the Zoo": (
        "Today I went to the zoo. I saw a {adjective} {animal} jumping up and down in its tree. "
        "He {verb_past} {adverb} through the large tunnel that led to its {adjective2} {place}. "
        "I got some peanuts and passed them through the cage to a gigantic gray {animal2} towering above my head. "
        "Feeding that animal made me hungry. I went to get a {adjective3} scoop of ice cream. It filled my stomach. "
        "Afterwards I had to {verb} {adverb2} to catch our bus. When I got home I {verb_past2} my mom for a {adjective4} day at the zoo."
    ),
    "Space Adventure": (
        "In the year {year}, a {adjective} astronaut named {name} launched into space aboard the {ship_name}. "
        "Their mission: to explore the {adjective2} surface of planet {planet}. "
        "Upon arrival, they discovered {number} {plural_noun} that could {verb}. "
        "With a {adjective3} plan and a trusty {tool}, {name} saved the day and returned to Earth a hero!"
    ),
    "The Silly Recipe": (
        "To make {dish}, start by finely chopping {number} {plural_noun}. "
        "Stir in a cup of {liquid} and a handful of {plural_noun2}. "
        "Season with {adjective} {spice} and bake for {number2} minutes until {adjective2}. "
        "Serve hot with {sauce} on top and enjoy with your favorite {noun}."
    ),
}

WORD_BANK = {
    "adjective": ["fuzzy", "shiny", "gloomy", "brave", "curious", "zany", "crispy", "icy", "mystic"],
    "adverb": ["quickly", "silently", "boldly", "happily", "gracefully", "oddly", "wildly"],
    "animal": ["monkey", "tiger", "panda", "giraffe", "elephant", "penguin", "llama"],
    "place": ["habitat", "cave", "nest", "enclosure", "pond", "station"],
    "verb": ["run", "dance", "sing", "glide", "bounce", "zoom", "twirl"],
    "verb_past": ["ran", "danced", "sang", "glided", "bounced", "zoomed", "twirled"],
    "planet": ["Zebulon", "Aurora", "Xenon", "Krypton", "Nova", "Eldora"],
    "tool": ["wrench", "scanner", "laser", "translator", "map"],
    "plural_noun": ["rocks", "pizzas", "robots", "clouds", "books", "dragons", "bubbles"],
    "liquid": ["water", "milk", "juice", "broth", "syrup", "soda"],
    "spice": ["cinnamon", "pepper", "curry", "paprika", "nutmeg"],
    "sauce": ["ketchup", "chocolate syrup", "pesto", "barbecue sauce"],
    "noun": ["hat", "keyboard", "mountain", "marble", "lantern", "trombone"],
    "name": ["Alex", "Jordan", "Riley", "Taylor", "Sam", "Casey"],
    "ship_name": ["StarSprinter", "Nebula One", "CosmoWing", "Lunar Echo"],
    "planetary_feature": ["crater", "ridge", "valley", "ocean"],
    "dish": ["galactic pie", "noodle surprise", "spicy stew", "crispy casserole"],
}

# --------------
# Util Functions
# --------------
FIELD_NAME_HINTS = {
    "adjective": "Adjective",
    "adverb": "Adverb",
    "animal": "Animal",
    "place": "Place",
    "verb": "Verb (present)",
    "verb_past": "Verb (past)",
    "noun": "Noun",
    "plural_noun": "Plural noun",
    "name": "Name",
    "ship_name": "Ship name",
    "planet": "Planet",
    "tool": "Tool",
    "liquid": "Liquid",
    "spice": "Spice",
    "sauce": "Sauce",
    "dish": "Dish",
    "year": "Year (e.g., 2121)",
    "number": "Number",
}

FIELD_ORDER_OVERRIDE = [
    "name", "year", "adjective", "adjective2", "adjective3", "adjective4", "adverb", "adverb2",
    "animal", "animal2", "place", "verb_past", "verb_past2", "verb", "planet", "ship_name", "number",
    "plural_noun", "plural_noun2", "tool", "dish", "liquid", "spice", "sauce", "noun", "number2",
]

formatter = Formatter()


def iter_fields(template: str):
    seen = []
    for literal_text, field_name, format_spec, conversion in formatter.parse(template):
        if field_name is not None:
            seen.append(field_name)
    return seen


def unique_preserve_order(seq):
    out = []
    seen = set()
    for x in seq:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out


def base_key(name: str) -> str:
    return re.sub(r"\d+$", "", name)


# ------------------
# UI Helper Widgets
# ------------------
class ScrollableFrame(ttk.Frame):
    def __init__(self, parent, *args, **kwargs):
        super().__init__(parent, *args, **kwargs)
        canvas = tk.Canvas(self, highlightthickness=0)
        scrollbar = ttk.Scrollbar(self, orient="vertical", command=canvas.yview)
        self.scrollable_frame = ttk.Frame(canvas)

        self.scrollable_frame.bind(
            "<Configure>", lambda e: canvas.configure(scrollregion=canvas.bbox("all"))
        )

        window = canvas.create_window((0, 0), window=self.scrollable_frame, anchor="nw")
        canvas.configure(yscrollcommand=scrollbar.set)

        def _on_mousewheel(event):
            canvas.yview_scroll(int(-1 * (event.delta / 120)), "units")

        canvas.bind_all("<MouseWheel>", _on_mousewheel)

        canvas.grid(row=0, column=0, sticky="nsew")
        scrollbar.grid(row=0, column=1, sticky="ns")

        self.columnconfigure(0, weight=1)
        self.rowconfigure(0, weight=1)


# -------------
# Main App UI
# -------------
class MadLibsApp(ttk.Frame):
    def __init__(self, master):
        super().__init__(master)
        self.master = master
        self.master.title("Mad Libs Generator")
        self.master.geometry("900x650")
        self.master.minsize(800, 580)
        self.pack(fill="both", expand=True)

        self.style = ttk.Style()
        self._setup_styles()
        self._build_menu()
        self._build_header()
        self._build_body()
        self._build_footer()

        # Initialize with first template
        first = list(TEMPLATES.keys())[0]
        self.template_var.set(first)
        self._on_template_change()

    # ------- UI Builders -------
    def _setup_styles(self):
        try:
            self.master.call("tk", "scaling", 1.2)
        except Exception:
            pass
        self.style.theme_use("clam")
        self.style.configure("TLabel", font=("Segoe UI", 10))
        self.style.configure("Header.TLabel", font=("Segoe UI", 14, "bold"))
        self.style.configure("TButton", font=("Segoe UI", 10))
        self.style.configure("Title.TLabel", font=("Segoe UI", 18, "bold"))

    def _build_menu(self):
        menubar = tk.Menu(self.master)

        file_menu = tk.Menu(menubar, tearoff=0)
        file_menu.add_command(label="Save Story...", command=self._save_story)
        file_menu.add_separator()
        file_menu.add_command(label="Exit", command=self.master.quit)
        menubar.add_cascade(label="File", menu=file_menu)

        edit_menu = tk.Menu(menubar, tearoff=0)
        edit_menu.add_command(label="Copy Story", command=self._copy_story)
        edit_menu.add_command(label="Clear Inputs", command=self._clear_inputs)
        menubar.add_cascade(label="Edit", menu=edit_menu)

        help_menu = tk.Menu(menubar, tearoff=0)
        help_menu.add_command(label="About", command=self._show_about)
        menubar.add_cascade(label="Help", menu=help_menu)

        self.master.config(menu=menubar)

    def _build_header(self):
        header = ttk.Frame(self)
        header.pack(fill="x", padx=16, pady=(12, 6))

        title = ttk.Label(header, text="Mad Libs Generator", style="Title.TLabel")
        title.pack(side="left")

        right = ttk.Frame(header)
        right.pack(side="right")

        ttk.Label(right, text="Template:").pack(side="left", padx=(0, 6))
        self.template_var = tk.StringVar()
        self.template_combo = ttk.Combobox(
            right,
            textvariable=self.template_var,
            values=list(TEMPLATES.keys()),
            state="readonly",
            width=28,
        )
        self.template_combo.bind("<<ComboboxSelected>>", lambda e: self._on_template_change())
        self.template_combo.pack(side="left")

    def _build_body(self):
        body = ttk.Frame(self)
        body.pack(fill="both", expand=True, padx=16, pady=6)

        # Left: dynamic fields
        left = ttk.Frame(body)
        left.pack(side="left", fill="both", expand=True)
        ttk.Label(left, text="Fill in the blanks:", style="Header.TLabel").pack(anchor="w", pady=(0, 6))
        self.scroll = ScrollableFrame(left)
        self.scroll.pack(fill="both", expand=True)
        self.fields_container = self.scroll.scrollable_frame

        # Right: output
        right = ttk.Frame(body)
        right.pack(side="left", fill="both", expand=True, padx=(16, 0))
        ttk.Label(right, text="Your story:", style="Header.TLabel").pack(anchor="w", pady=(0, 6))
        self.output = tk.Text(right, wrap="word", height=20, font=("Consolas", 11))
        self.output.pack(fill="both", expand=True)

    def _build_footer(self):
        footer = ttk.Frame(self)
        footer.pack(fill="x", padx=16, pady=(6, 12))

        self.btn_generate = ttk.Button(footer, text="Generate", command=self._generate)
        self.btn_random = ttk.Button(footer, text="Random Fill", command=self._random_fill)
        self.btn_clear = ttk.Button(footer, text="Clear", command=self._clear_all)
        self.btn_copy = ttk.Button(footer, text="Copy", command=self._copy_story)
        self.btn_save = ttk.Button(footer, text="Save...", command=self._save_story)

        for w in [self.btn_generate, self.btn_random, self.btn_clear, self.btn_copy, self.btn_save]:
            w.pack(side="left", padx=6)

    # ------- Logic -------
    def _on_template_change(self):
        for child in self.fields_container.winfo_children():
            child.destroy()

        template_name = self.template_var.get()
        template = TEMPLATES.get(template_name, "")
        fields = iter_fields(template)
        # Use the template fields in a reasonable order with override preference
        unique_fields = unique_preserve_order(fields)
        # Reorder by FIELD_ORDER_OVERRIDE priority
        def sort_key(k):
            try:
                return (0, FIELD_ORDER_OVERRIDE.index(k))
            except ValueError:
                return (1, k)
        unique_fields.sort(key=sort_key)

        self.inputs = {}
        self.input_entries = {}
        for f in unique_fields:
            base = base_key(f)
            label_text = FIELD_NAME_HINTS.get(base, base.replace("_", " ").title())
            row = ttk.Frame(self.fields_container)
            row.pack(fill="x", pady=3)
            ttk.Label(row, text=label_text + f" ({f})", width=26).pack(side="left")
            var = tk.StringVar()
            entry = ttk.Entry(row, textvariable=var)
            entry.pack(side="left", fill="x", expand=True)
            self.inputs[f] = var
            self.input_entries[f] = entry

        # Autofocus first field
        if self.inputs:
            first_key = list(self.inputs.keys())[0]
            try:
                self.input_entries[first_key].focus_set()
            except Exception:
                pass
        # Clear output
        self.output.delete("1.0", tk.END)

    def _generate(self):
        template_name = self.template_var.get()
        template = TEMPLATES.get(template_name, "")
        mapping = {}
        missing = []
        for key, var in self.inputs.items():
            val = var.get().strip()
            if not val:
                missing.append(key)
            mapping[key] = val

        if missing:
            if not messagebox.askyesno(
                "Missing fields",
                f"Some fields are empty ({', '.join(missing)}). Generate anyway?",
            ):
                return

        try:
            story = template.format(**mapping)
        except KeyError as e:
            messagebox.showerror("Error", f"Missing key: {e}")
            return
        except Exception as e:
            messagebox.showerror("Error", str(e))
            return

        self.output.delete("1.0", tk.END)
        self.output.insert(tk.END, story)

    def _random_fill(self):
        for key, var in self.inputs.items():
            base = base_key(key)
            candidates = WORD_BANK.get(base)
            if candidates:
                choice = random.choice(candidates)
            elif base in {"number", "year"}:
                choice = str(random.randint(2, 3000 if base == "year" else 50))
            else:
                # Fallback: silly syllables
                syllables = ["ba", "zo", "qu", "mi", "ra", "to", "lu", "xe"]
                choice = "".join(random.choice(syllables) for _ in range(random.randint(2, 4)))
            var.set(choice)

    def _clear_inputs(self):
        for var in self.inputs.values():
            var.set("")

    def _clear_all(self):
        self._clear_inputs()
        self.output.delete("1.0", tk.END)

    def _copy_story(self):
        text = self.output.get("1.0", tk.END).strip()
        if not text:
            messagebox.showinfo("Copy", "Nothing to copy yet. Generate a story first.")
            return
        self.clipboard_clear()
        self.clipboard_append(text)
        self.update()  # ensure it stays on clipboard
        messagebox.showinfo("Copy", "Story copied to clipboard!")

    def _save_story(self):
        text = self.output.get("1.0", tk.END).strip()
        if not text:
            messagebox.showinfo("Save", "Nothing to save yet. Generate a story first.")
            return
        file = filedialog.asksaveasfilename(
            defaultextension=".txt",
            filetypes=[("Text Files", "*.txt"), ("All Files", "*.*")],
            title="Save your Mad Libs story",
        )
        if file:
            try:
                with open(file, "w", encoding="utf-8") as f:
                    f.write(text)
                messagebox.showinfo("Save", f"Saved to {file}")
            except Exception as e:
                messagebox.showerror("Save Error", str(e))

    def _show_about(self):
        messagebox.showinfo(
            "About",
            "Mad Libs Generator\n\nCreate hilarious stories by filling in the blanks!\nBuilt with Python Tkinter.",
        )

    # Convenience for clipboard methods on Frame
    def clipboard_clear(self):
        self.master.clipboard_clear()

    def clipboard_append(self, text):
        self.master.clipboard_append(text)

    def update(self):
        self.master.update()


# -------------
# Entry Point
# -------------

def main():
    root = tk.Tk()
    MadLibsApp(root)
    root.mainloop()


if __name__ == "__main__":
    main()
