import os
import re

file_path = r'D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\remotion\src\videos\advance_novoestrela_20261225_082101\Video.tsx'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace all staticFile('...') with a format that doesn't rely on the public directory mapping if possible, 
# or ensure the paths are correct relative to the public dir.
# The issue seems to be path resolution in remotion still.
# Let's try prepending './' or checking if it needs absolute paths.
# Wait, staticFile('name') should work if the public folder is set correctly.
# The error was 404 for http://localhost:3005/public/img_1_limpo.jpg
# This means it's trying to find it at /public/img_1_limpo.jpg, 
# but it should be just /img_1_limpo.jpg if the public folder is the root.
# Let's look at the config again.

content = content.replace("staticFile('", "staticFile('./")

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
