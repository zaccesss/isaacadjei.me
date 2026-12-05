import type { BlogPost } from "../index"

const _year_2038_problem: BlogPost = {
  slug: "year-2038-problem",
  title: "The Year 2038 Problem: When 32-Bit Time Runs Out",
  date: "2026-12-05",
  type: "article",
  cover_image: "/images/blog/covers/year-2038-problem.webp",
  cover_credit: "Photo: Immo Wegmann, Unsplash Licence, via Unsplash",
  cover_alt: "A weathered white clock face with black Roman numerals on a black background, its hands showing about five to twelve",
  description:
    "At 03:14:07 UTC on 19 January 2038, a signed 32-bit count of seconds since 1970 overflows. What breaks, why embedded systems are most at risk and how to check your own code.",
  tags: ["Embedded", "C", "SoftwareEngineering", "Linux", "Learning"],
  published: true,
  content: [
    {
      type: "p",
      text: "Most people remember the Year 2000 problem as a scare that came to nothing. It came to nothing because a lot of engineers spent years fixing it. There is another date bug of the same kind waiting in just over eleven years. This one lives deep inside the C standard library, file systems, network protocols and the firmware of devices that may still be in service when it arrives.",
    },
    {
      type: "p",
      text: "It matters to anyone who stores timestamps on a microcontroller. It is also a neat example of how a sensible design decision from the 1970s turns into a deadline.",
    },
    {
      type: "h2",
      text: "Unix time in one paragraph",
    },
    {
      type: "p",
      text: "Unix-like systems represent time as the number of seconds since 00:00:00 UTC on 1 January 1970, called the epoch. In C this lives in a type called [time_t](https://man7.org/linux/man-pages/man2/time.2.html). For decades, on many systems, time_t was a signed 32-bit integer. A signed 32-bit integer can hold values up to 2,147,483,647. Add that many seconds to the epoch and you reach 03:14:07 UTC on Tuesday 19 January 2038.",
    },
    {
      type: "h2",
      text: "What happens one second later",
    },
    {
      type: "p",
      text: "Adding one to the largest positive signed 32-bit value wraps around to the most negative one, -2,147,483,648. Interpreted as a time, that is 20:45:52 UTC on 13 December 1901. A system that has not been fixed will think it has jumped back about 136 years.",
    },
    {
      type: "code",
      lang: "c",
      text: `#include <stdio.h>
#include <stdint.h>
#include <time.h>

int main(void) {
    int32_t t = INT32_MAX;          // 2147483647
    time_t before = (time_t)t;
    printf("before: %s", asctime(gmtime(&before)));

    // the cast is what a 32-bit time_t would do on overflow
    int32_t wrapped = (int32_t)((uint32_t)t + 1u);
    time_t after = (time_t)wrapped;
    printf("after:  %s", asctime(gmtime(&after)));
    return 0;
}

/* on a 64-bit machine:
   before: Tue Jan 19 03:14:07 2038
   after:  Fri Dec 13 20:45:52 1901 */`,
    },
    {
      type: "callout",
      tone: "note",
      text: "Signed overflow is undefined behaviour in C, which is why the example adds in unsigned arithmetic and converts back. Real systems do not care about the language lawyering: the counter simply wraps.",
    },
    {
      type: "h2",
      text: "What actually breaks",
    },
    {
      type: "p",
      text: "Anything that compares, sorts or calculates with times. Certificates suddenly look expired or not yet valid. Scheduled jobs fire at the wrong moment or never. Logs sort into the wrong order. A timeout calculated as now plus some seconds can land in the past and fire immediately.",
    },
    {
      type: "p",
      text: "That last one has already happened. In 2006, AOLserver software failed because a default timeout of one billion seconds, added to the current date, went past the 2038 limit. One billion seconds before the overflow is 13 May 2006. Bugs like this show up early whenever software calculates dates far into the future, such as 30-year mortgages, long certificates or expiry dates set to effectively never.",
    },
    {
      type: "h2",
      text: "Who has already fixed it",
    },
    {
      type: "table",
      headers: ["Layer", "Fix"],
      rows: [
        ["64-bit operating systems", "time_t has been 64 bits for years. A signed 64-bit count of seconds will not overflow for around 292 billion years"],
        ["Linux kernel on 32-bit hardware", "[Linux 5.6](https://kernelnewbies.org/Linux_5.6), released in 2020, supports a 64-bit time_t on 32-bit architectures"],
        ["GNU C Library", "[glibc 2.34](https://sourceware.org/glibc/wiki/Release/2.34) (August 2021) lets 32-bit programs use a 64-bit time_t when built with _TIME_BITS=64"],
        ["Distributions", "Debian has [moved its 32-bit ARM ports to a 64-bit time_t](https://wiki.debian.org/ReleaseGoals/64bit-time), rebuilding a large part of the archive to do it"],
      ],
    },
    {
      type: "h2",
      text: "Why embedded systems are the real worry",
    },
    {
      type: "p",
      text: "Phones and laptops get replaced every few years and run 64-bit operating systems. The risk sits with devices that are built once and left alone: industrial controllers, building management systems, medical devices, cars, routers and anything with a 32-bit microcontroller and a real-time clock. Some of the equipment installed this year will still be running in 2038.",
    },
    {
      type: "p",
      text: "It is not only the operating system. Time is stored in file formats, database columns and network protocols. A 32-bit timestamp field in a binary protocol or a 32-bit integer column in a database will overflow regardless of what the OS does. Fixing it means changing the format, which means every device that reads it has to change too.",
    },
    {
      type: "h2",
      text: "How I check my own code",
    },
    {
      type: "ol",
      items: [
        "Print sizeof(time_t) on every target. On a desktop it is 8. On a 32-bit embedded toolchain it may be 4. Do not assume.",
        "Search for timestamps squeezed into 32-bit types: uint32_t epoch, int32_t seconds and the like. An unsigned 32-bit count lasts until 2106, which is better, but it cannot represent dates before 1970.",
        "Check binary formats and protocols. If I define a packet with a timestamp field, I make it 64 bits from the start.",
        "Check databases. A Unix time stored as a 32-bit INT column has the same problem. A proper date and time type or a 64-bit integer does not.",
        "Test with the clock set past 2038. Many bugs only appear when the system thinks it is already the future.",
      ],
    },
    {
      type: "code",
      lang: "c",
      text: `#include <stdio.h>
#include <time.h>

int main(void) {
    // 8 means this target is safe from the 2038 overflow in time_t itself
    printf("sizeof(time_t) = %zu bytes\\n", sizeof(time_t));
    return 0;
}`,
    },
    {
      type: "h2",
      text: "The bigger lesson",
    },
    {
      type: "p",
      text: "Every fixed-width number is a promise about the future. Thirty-two bits of seconds looked like plenty in 1970. The lesson I take from it is not to panic about 2038 but to ask, whenever I choose a type for a counter or a timestamp, how long it needs to last and what happens when it runs out. Sometimes the answer is that it will never matter. Sometimes it is a date I can name.",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "LWN.net: approaching the kernel year-2038 end game", url: "https://lwn.net/Articles/776435/" },
        { text: "glibc 2.34 release notes", url: "https://sourceware.org/glibc/wiki/Release/2.34" },
        { text: "Debian wiki: the 64-bit time_t transition", url: "https://wiki.debian.org/ReleaseGoals/64bit-time" },
        { text: "Kernel Newbies: Linux 5.6", url: "https://kernelnewbies.org/Linux_5.6" },
        { text: "The time(2) manual page", url: "https://man7.org/linux/man-pages/man2/time.2.html" },
      ],
    },
    {
      type: "h2",
      text: "Watch or listen",
    },
    {
      type: "video",
      youtubeId: "QJQ691PTKsA",
      title: "Numberphile: End of Time (Unix), on the 2038 overflow",
    },
    {
      type: "spotify",
      episodeId: "19osixUOPH21c1FqJST2lc",
      title: "Malicious Life: The Y2K Bug, Part 1",
    },
  ],
}

export default _year_2038_problem
