import urllib.request
import urllib.parse
import xml.etree.ElementTree as ET

url = "http://export.arxiv.org/api/query?id_list=2101.06303"
print(f"Fetching {url}...")
try:
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    )
    with urllib.request.urlopen(req) as response:
        content = response.read()
    
    # Parse XML
    root = ET.fromstring(content)
    # The namespaces
    ns = {'atom': 'http://www.w3.org/2005/Atom'}
    
    for entry in root.findall('atom:entry', ns):
        title = entry.find('atom:title', ns).text.strip()
        summary = entry.find('atom:summary', ns).text.strip()
        print("Title:", title)
        print("Summary:")
        print(summary)
except Exception as e:
    print("Error:", e)
