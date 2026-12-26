# Hoofbeats

**[Play it in your browser](https://m3gabraintin-c.github.io/hoofbeats/)**, free, nothing to install.

<img src="screenshot.png" alt="The Hoofbeats home screen" width="300">

A medical trivia game. Name one thing that fits the prompt; the rarer the answer, the more it scores (20, 40, 60, 80 or 100). Only the one or two rarest answers on a prompt score 100, and each lower score holds more answers. A round of seven is out of 700. The name comes from "when you hear hoofbeats, think horses, not zebras".

Pick **Medicine**, **Pharmacy** or **Combined** at the top. Each has its own daily round, unlimited run and stampede.

- **Daily round**: seven prompts, 30 seconds each, the same for everyone, new at midnight UTC. The past week stays playable. You get one go at each round, and the clock keeps running if you leave.
- **Unlimited**: prompts keep coming until you end the run. Pick topics, and switch the clock off if you like. No prompt repeats until you've seen every one in your topics. You can also replay only the prompts you missed, or count only answers worth 60 points or more.
- **Stampede**: one prompt, 60 seconds, name as many as you can.
- **Field guide**: every answer you've found, by topic.

If a guess you know is right gets rejected, you can add it to your own list. It then counts in unlimited and stampede, but never in the daily round or towards a best score. Progress can be moved between devices with a code from the home screen.

"Watch a demo" on the home screen (or adding `#demo` to the address) plays a short scripted run without touching saved progress.

It's trivia for fun. No clinician has reviewed the answers, so don't use it for study or patient care.

More things like this: [@vibecode.claude](https://www.instagram.com/vibecode.claude/) on Instagram.

## Run it

There is no build step. Open `index.html`, or serve the folder with `python3 -m http.server`.

Tests: `node --test test/*.test.js`

## Files

- `questions.js`: the prompt bank, in a plain text format explained at the top of the file
- `aliases.js`: other names for an answer wherever it appears, such as brands and abbreviations
- `engine.js`: answer matching, dealing and scoring, with no DOM
- `app.js`: screens and saved progress (`localStorage`)
- `sound.js`: the hoofbeat sounds
- `art.js`: the animals, drawn as SVG

Add new prompts at the end of `questions.js`, then add a row to `SCHEDULE` in `engine.js` with a future start day. That keeps rounds already played the same. Don't reorder or remove prompts. If you reword one, add the old and new wording to `RENAMED` in `engine.js` so saved progress still finds it.

A prompt belongs to Pharmacy if its topic is in `PHARMACY` in `engine.js`, and to Medicine otherwise. A daily round has at most two prompts a topic, repeats nothing from the last 14 days (10 in Pharmacy), and only uses prompts with a 100-point answer. Combined rounds take three or four from each side and never share a prompt with that day's other two rounds.

The answer lists were written by Claude. Many of the drug lists were filled out from the WHO ATC class lists as shown on Wikipedia; the rest haven't been checked against a source. No clinician has reviewed any of it. Difficulty tiers are judgement calls, not player statistics.
