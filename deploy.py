# -*- coding: utf-8 -*-
"""一键构建并原子发布 blog.ratapi.com 到服务器 /var/www/blog"""
import os
import subprocess
import sys
import tarfile

sys.path.insert(0, r"C:\Users\Administrator\opencode-tools")
import ssh

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")
ARCHIVE = os.path.join(ROOT, "blog-dist.tar.gz")


def main():
    print("[1/4] Building Astro site & Pagefind index...")
    res = subprocess.run("npm run build", cwd=ROOT, shell=True)
    if res.returncode != 0:
        sys.exit(res.returncode)

    print("[2/4] Packaging dist/ ...")
    if os.path.exists(ARCHIVE):
        os.remove(ARCHIVE)
    with tarfile.open(ARCHIVE, "w:gz") as tar:
        tar.add(DIST, arcname=".")

    print("[3/4] Uploading archive to server...")
    ssh.put(ARCHIVE, "/tmp/blog-dist.tar.gz")
    os.remove(ARCHIVE)

    print("[4/4] Atomic swap into /var/www/blog ...")
    cmd = (
        'bash -c "set -e; '
        "rm -rf /var/www/blog_new /var/www/blog_old && "
        "mkdir -p /var/www/blog_new && "
        "tar -xzf /tmp/blog-dist.tar.gz -C /var/www/blog_new && "
        "chown -R www-data:www-data /var/www/blog_new && "
        "if [ -d /var/www/blog ]; then mv /var/www/blog /var/www/blog_old; fi && "
        "mv /var/www/blog_new /var/www/blog && "
        'rm -rf /var/www/blog_old /tmp/blog-dist.tar.gz && echo DEPLOY_OK"'
    )
    out = ssh.sudo(cmd)
    print(out)
    if "DEPLOY_OK" not in out:
        sys.exit(1)
    print("Done! Published to https://blog.ratapi.com/")


if __name__ == "__main__":
    main()
