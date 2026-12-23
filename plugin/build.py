#!/usr/bin/env python3
"""Package the independent Designer plugin; no standalone source is read."""
# Copyright (C) 2026 Vladimir Zakharov / viavision.pro
# SPDX-License-Identifier: GPL-3.0-only
import argparse
import json
import os
import re
import shutil
import subprocess
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent
VERSION = json.loads((ROOT / 'frontend/package.json').read_text())['version']
HTML = ('index.html', 'views/advanced.html', 'views/simple.html', 'views/compact.html')
FILES = (
    *HTML,
    'assets/css/compact.css', 'assets/css/diagnostics.css', 'assets/css/dashboard.css', 'assets/css/simple.css', 'assets/css/setup.css',
    'assets/js/launch.js', 'assets/js/python-data.js', 'assets/js/preferences.js', 'assets/js/dashboard-motion.js', 'assets/js/state.js', 'assets/js/designer-client.js',
    'assets/js/demo.js', 'data/demo.json', 'data/config.json', 'data/properties.json', 'd3plugin.json', 'icon.svg',
    'assets/icons/favicon.ico', 'docs/LICENSE', 'README.txt', 'assets/js/app.js', 'docs/VUE-LICENSE.txt',
    'assets/icons/favicon.svg', 'assets/icons/favicon-32.png', 'assets/icons/apple-touch-icon.png',
)


def validate_version(source):
    expected_banner = f'/*! DPD Plugin {VERSION} */'
    if expected_banner not in (source / 'assets/js/app.js').read_text():
        raise ValueError('Vue bundle version differs from frontend/package.json. Rebuild before packing.')
    for name in HTML:
        versions = re.findall(r'[?&]v=([^"\s&]+)', (source / name).read_text())
        if not versions or any(value != VERSION for value in versions):
            raise ValueError(f'{name} contains asset versions that differ from {VERSION}')
    config = json.loads((source / 'data/config.json').read_text())
    for name, text in (('data/config.json', config['_README']), ('README.txt', (source / 'README.txt').read_text())):
        if f'DPD-{VERSION}' not in text:
            raise ValueError(f'{name} must refer to the install folder DPD-{VERSION}')


def compile_frontend():
    frontend = ROOT / 'frontend'
    vite = frontend / 'node_modules/vite/bin/vite.js'
    if not vite.is_file():
        raise ValueError('Install development dependencies first: cd plugin/frontend && npm ci')
    subprocess.run([os.environ.get('DPD_NODE', 'node'), str(vite), 'build'], cwd=frontend, check=True)
    shutil.copyfile(frontend / 'node_modules/vue/LICENSE', ROOT / 'DPD/docs/VUE-LICENSE.txt')



def build(output=None):
    source = ROOT / 'DPD'
    missing = [name for name in FILES if not (source / name).is_file()]
    if missing:
        raise ValueError('Missing plugin files: ' + ', '.join(missing))
    validate_version(source)
    destination = Path(output) if output else ROOT / ('dist/DPD_v' + VERSION + '_Plugin.zip')
    destination.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(dir=destination.parent, prefix='.' + destination.name, delete=False) as staging:
        staged = Path(staging.name)
        try:
            with ZipFile(staging, 'w', compression=ZIP_DEFLATED) as archive:
                for name in FILES:
                    # Stable metadata keeps the download reproducible between machines.
                    info = ZipInfo('DPD-' + VERSION + '/' + name, date_time=(2026, 10, 29, 0, 0, 0))
                    info.compress_type = ZIP_DEFLATED
                    info.external_attr = 0o100644 << 16
                    archive.writestr(info, (source / name).read_bytes())
            staging.close()
            staged.replace(destination)
        finally:
            staged.unlink(missing_ok=True)
    return destination


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--rebuild', action='store_true', help='Compatibility flag. Packaging always rebuilds Vue.')
    args = parser.parse_args()
    compile_frontend()
    print(build(args.output))
