import re
import ipaddress
from urllib.parse import urlparse


class URLAnalyzer:

    def __init__(self):

        self.shorteners = {
            "bit.ly", "goo.gl", "shorte.st", "go2l.ink",
            "x.co", "ow.ly", "t.co", "tinyurl.com",
            "tr.im", "is.gd", "cli.gs", "yfrog.com",
            "migre.me", "ff.im", "tiny.cc", "url4.eu",
            "twit.ac", "su.pr", "twurl.nl", "snipurl.com",
            "short.to", "budurl.com", "ping.fm", "post.ly",
            "just.as", "bkite.com", "snipr.com", "fic.kr",
            "loopt.us", "doiop.com", "short.ie", "kl.am",
            "wp.me", "rubyurl.com", "om.ly", "to.ly",
            "bit.do", "t.ly", "v.gd"
        }

    def extract_features(self, url: str) -> dict:

        features = {}

        url = url.strip()

        # Ensure the URL has a scheme
        if not re.match(r"^[a-zA-Z]+://", url):
            url = "http://" + url

        parsed_url = urlparse(url)

        if parsed_url.scheme not in ("http", "https"):
            raise ValueError("Only HTTP and HTTPS URLs are supported")

        domain = parsed_url.hostname

        if not domain:
            raise ValueError("Invalid website URL")

        domain = domain.lower()

        # Original UCI feature encoding:
        # 1  = Legitimate characteristic
        # 0  = Suspicious characteristic
        # -1 = Phishing-related characteristic

        # 1. IP Address

        try:
            ipaddress.ip_address(domain)
            has_ip = True

        except ValueError:
            has_ip = bool(
                re.fullmatch(
                    r"(0x[0-9a-f]+\.){3}0x[0-9a-f]+",
                    domain
                )
            )

        features["having_IP_Address"] = -1 if has_ip else 1

        # 2. URL Length

        url_length = len(url)

        if url_length < 54:
            features["URL_Length"] = 1

        elif url_length <= 75:
            features["URL_Length"] = 0

        else:
            features["URL_Length"] = -1

        # 3. URL Shortening Service

        is_shortened = any(
            domain == shortener
            or domain.endswith("." + shortener)
            for shortener in self.shorteners
        )

        features["Shortining_Service"] = -1 if is_shortened else 1

        # 4. Presence of @ Symbol

        features["having_At_Symbol"] = -1 if "@" in url else 1

        # 5. Double Slash Redirecting

        remaining_url = url.split("://", 1)[1]

        features["double_slash_redirecting"] = (
            -1 if "//" in remaining_url else 1
        )

        # 6. Prefix and Suffix

        features["Prefix_Suffix"] = -1 if "-" in domain else 1

        # 7. Subdomains

        clean_domain = domain.removeprefix("www.")

        dot_count = clean_domain.count(".")

        if has_ip or dot_count <= 1:
            features["having_Sub_Domain"] = 1

        elif dot_count == 2:
            features["having_Sub_Domain"] = 0

        else:
            features["having_Sub_Domain"] = -1

        # 8. HTTPS Token in Domain

        features["HTTPS_token"] = -1 if "https" in domain else 1

        # 9. Port
        # URL-based approximation of the original UCI port feature

        port = parsed_url.port

        if port is not None and port not in [80, 443]:
            features["port"] = -1

        else:
            features["port"] = 1

        return features

    def get_url_feature_names(self):

        return [
            "having_IP_Address",
            "URL_Length",
            "Shortining_Service",
            "having_At_Symbol",
            "double_slash_redirecting",
            "Prefix_Suffix",
            "having_Sub_Domain",
            "HTTPS_token",
            "port"
        ]