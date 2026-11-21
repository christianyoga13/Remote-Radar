import { assertEquals, assertThrows } from "@std/assert";
import { assertSafePublicHttpUrl, constantTimeEqual } from "./security.ts";

Deno.test("assertSafePublicHttpUrl allows valid public https URLs", () => {
  const url = assertSafePublicHttpUrl("https://boards.greenhouse.io/acme");
  assertEquals(url.hostname, "boards.greenhouse.io");
});

Deno.test("assertSafePublicHttpUrl blocks localhost, private IPs, metadata, and non-http schemes", () => {
  const blocked = [
    "http://localhost:54321/rest/v1/",
    "http://127.0.0.1:8080/admin",
    "http://169.254.169.254/latest/meta-data/",
    "http://10.0.0.1/internal",
    "http://172.16.0.5/",
    "http://192.168.1.1/",
    "http://[::1]/",
    "http://[fc00::1]/",
    "http://[fe80::1]/",
    "http://metadata.google.internal/computeMetadata/v1/",
    "http://2130706433/",
    "file:///etc/passwd",
    "javascript:alert(1)",
    "https://user:pass@example.com/",
  ];

  for (const url of blocked) {
    assertThrows(() => assertSafePublicHttpUrl(url));
  }
});

Deno.test("constantTimeEqual compares secrets accurately", () => {
  assertEquals(constantTimeEqual("super-secret", "super-secret"), true);
  assertEquals(constantTimeEqual("super-secret", "super-secrex"), false);
  assertEquals(constantTimeEqual("super-secret", "short"), false);
  assertEquals(constantTimeEqual(null, "super-secret"), false);
  assertEquals(constantTimeEqual("", ""), false);
});
