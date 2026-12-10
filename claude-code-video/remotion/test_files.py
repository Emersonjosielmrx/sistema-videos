import os
print("Current dir:", os.getcwd())
print("Files in remotion:", os.listdir('.'))
if os.path.exists('src/lib'):
    print("Files in src/lib:", os.listdir('src/lib'))
