# @sweet.beats/cli

`sweetbeats` operates a [sweet.beats.studio](https://sweetbeats.studio) station from a terminal. It has one
command for each operation in the station's public API, plus a few of its own:
`use`, `login`, `logout`, `whoami`, `tracks upload`, `plays export` and
`events tail`.

Documentation: [Using the CLI](https://dev.sweetbeats.studio/guides/using-the-cli) · [API reference](https://dev.sweetbeats.studio/reference).

It needs Node 22 or later and nothing else.

## Install

Run it without installing:

```sh
npx @sweet.beats/cli whoami
```

Or install it once. The command is `sweetbeats`:

```sh
npm install --global @sweet.beats/cli
sweetbeats --help
```

## Pick a station and sign in

`use` names the station every later command talks to:

```sh
sweetbeats use my-station
```

A station at its own `<slug>.sweetbeats.studio` needs nothing more. For a local
station, add its address: `sweetbeats use local --origin http://localhost:8797`.

`login --token` checks an API token with one call and stores it for that
station:

```sh
sweetbeats login --token sbk_...
```

`sweetbeats login` with no token signs in through the browser. Mint a token under
Settings, Tokens, in the station's console.

For a script, set `SWEETBEATS_STATION` and `SWEETBEATS_TOKEN` instead. A token
passed in the environment is used for that run and never written to disk.

## Examples

```sh
sweetbeats whoami
sweetbeats shows list
sweetbeats shows create --name "Morning Drive"
sweetbeats schedule occurrences --from 2026-07-01T00:00:00Z --to 2026-07-08T00:00:00Z
sweetbeats tracks upload ./music
sweetbeats plays export --from 2026-07-01 --to 2026-09-30T23:59:59Z > q3.csv
```

`sweetbeats <group>` lists the commands in a group, and
`sweetbeats <group> <command> --help` describes one: its flags, the scope it
needs and the request it sends.

## Output

Lists print as tables and one record prints as lines of key and value. With
`--json`, stdout is the decoded response and nothing else, so it can be piped:

```sh
sweetbeats shows list --all --json | jq '.[].name'
```

A failed request prints its problem document on stderr and exits 1. A command
line that cannot be used exits 2. A login you cancel with Ctrl-C exits 130. Under
`--json` the problem is one line of JSON.

## Where it keeps things

The configuration (the current station and its address) is `config.json`. The
credentials are `credentials.json`. Both are in `$XDG_CONFIG_HOME/sweetbeats`,
or `~/.config/sweetbeats` when that is unset. The directory is readable by you
alone (mode 700) and so are both files (mode 600). While one `sweetbeats`
process renews a login it holds `credentials.lock` beside them, so that several
processes started together do not each renew it; a lock left by a process that
died is ignored after 15 seconds.

`sweetbeats logout` tells the station to end the login, then removes the
credential for it. Only that login ends: another computer's stays. If the station
cannot be reached, the credential is still removed and the output says so; end
the login under Settings, Installed apps, in the console.

An upload also writes a `.sweetbeats-uploads.json` manifest in the folder it
uploads, so a second run skips what is already on the station.
