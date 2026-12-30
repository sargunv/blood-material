#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
out="${1:-$root/dist}"
blood="${BLOOD:-blood}"
pkg_cache="${BLOOD_PKG_CACHE:-${XDG_CACHE_HOME:-$HOME/.cache}/blood/v1/pkgs}"

cd "$root"

"$blood" pkg fetch >/dev/null

pkg_hash() {
    local target="$1"
    awk -v target="\"$target\"" '
        $1 == "name:" && $2 == target { found = 1; next }
        found && $1 == "hash:" {
            gsub(/"/, "", $2)
            sub(/^blake3:/, "", $2)
            print $2
            exit
        }
    ' "$root/package.lock"
}

ui_web_hash="$(pkg_hash "ui.web")"
ui_hash="$(pkg_hash "ui")"

if [[ -z "$ui_web_hash" || -z "$ui_hash" ]]; then
    printf 'build-web: missing ui or ui.web entry in package.lock\n' >&2
    exit 1
fi

ui_web_dir="$pkg_cache/$ui_web_hash"
ui_dir="$pkg_cache/$ui_hash"

mkdir -p "$out"
"$blood" build material.demo --cdylib --target wasm32-unknown-unknown -o "$out/surface.wasm"

cp "$ui_web_dir/js/"{abi.js,trap.js,host.js,window.js,render.js,editor.js} "$out/"
cp "$ui_dir/linux/shaders.wgsl.inc" "$out/ui.wgsl"
cp "$root/demo/web/index.html" "$out/index.html"
cp "$root/demo/web/boot.js" "$out/boot.js"
chmod 644 "$out/"*.js "$out/ui.wgsl" "$out/index.html" "$out/surface.wasm"

printf 'built web demo -> %s\n' "$out"
