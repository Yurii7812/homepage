# the-note

[GitHub — source code and latest instructions](https://github.com/Yurii7812/the-note)

A small Vim-based Markdown notebook for uninterrupted journaling. Write in a daily note, add marks after passages and index only what is worth revisiting. The original text stays in place.

## Getting started

- `gj`: open today's note.
- Write `### keyword` after a passage to mark it.
- `gc`: choose a mark and add it to a group.
- `gi`: open the index.
- `gs`: search notes and marks.
- `gl`: insert a link.
- `gh`: open the help guide.

Groups serve as indexes. AI integration is optional. Consult the GitHub README for the latest features and key bindings.

## Installation (Linux)

Vim 8.2 or later is required; ripgrep speeds up search.

```sh
git clone https://github.com/Yurii7812/the-note.git ~/the-note
sh ~/the-note/install/install.sh
the-note
```

Update with `the-note --update`.

[A philosophy of journaling](../journaling/guide.md)
