"""Produce a validated backup from LeetCode's public profile."""
import json
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

username = "saketrock018"
query = """query Profile($user: String!) {
  matchedUser(username: $user) {
    username
    submitStatsGlobal { acSubmissionNum { difficulty count } }
  }
}"""
req = urllib.request.Request("https://leetcode.com/graphql/",
    data=json.dumps({"query":query,"variables":{"user":username}}).encode(),
    headers={"Content-Type":"application/json","Referer":f"https://leetcode.com/u/{username}/","User-Agent":"Mozilla/5.0"})
with urllib.request.urlopen(req, timeout=20) as response:
    user = json.load(response)["data"]["matchedUser"]
if user["username"] != username:
    raise ValueError("Unexpected profile")
counts = {r["difficulty"]:r["count"] for r in user["submitStatsGlobal"]["acSubmissionNum"]}
values = [counts[k] for k in ("All","Easy","Medium","Hard")]
if not all(type(v) is int and v>=0 for v in values) or not values[0] or sum(values[1:]) != values[0]:
    raise ValueError("Invalid difficulty totals")
data = {"values":values,"timestamp":int(datetime.now(timezone.utc).timestamp()*1000)}
Path("leetcode.json").write_text(json.dumps(data)+"\n",encoding="utf8")
print(data)
