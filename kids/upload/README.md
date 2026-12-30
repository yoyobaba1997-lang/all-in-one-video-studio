# YouTube upload: Pinku Pencil series

- Playlist: `PLXKtztrPNlCc` (public). Two videos a day; dates and India times are in `../PLAN.md`.
- Every video: Made for Kids ON, category Education (27), language Hindi.
- MP4s are in `outputs/kids/` (not in git). If missing: `python3 studio.py kids all --jobs 3`.

Steps for each video, in the order of the PLAN.md table:

1. List the channel uploads (`UU9-Jv7KYznJZmYki7e4iO0A`, private ones included). Skip any title that is already there.
2. `python3 kids/upload/details.py NN` prints the request body. POST it with the connected YouTube account to
   `https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status` with header `X-Upload-Content-Type: video/mp4`. The answer has a `location` header.
3. `bash kids/upload/send.sh NN "<location>"` sends the file and prints the video id.
4. Add the id to the playlist, then check privacyStatus, publishAt, madeForKids and processing on YouTube.

If a slot has passed, move the video to a later free slot in PLAN.md (at most 2 kids videos public on one day). `details.py` refuses past slots.

`uploadLimitExceeded` means the channel's daily limit is used up. Stop and try the next day.
On 30 Dec 2026 it came after 10 uploads (6 kids, 4 Gita).
The Gita series uses the same limit, so leave room for its 2 videos a day.
Put each uploaded id in the Status column of PLAN.md. A `publishAt` that is already past makes the video public at once.
