# YouTube upload: Pinku Pencil series

- Playlist: `PLXKtztrPNlCc` (public). One video a day, 5 PM India time, dates in `../PLAN.md`.
- Every video: Made for Kids ON, category Education (27), language Hindi.
- MP4s are in `outputs/kids/` (not in git). If missing: `python3 studio.py kids all --jobs 3`.

Steps for each video, in date order (01, 09, 03, 02, 04, 06, 08, 12, 11, 07, 05, 13, 14, 15, 10, 16 to 30):

1. List the channel uploads (`UU9-Jv7KYznJZmYki7e4iO0A`, private ones included). Skip any title that is already there.
2. `python3 kids/upload/details.py NN` prints the request body. POST it with the connected YouTube account to
   `https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status` with header `X-Upload-Content-Type: video/mp4`. The answer has a `location` header.
3. `bash kids/upload/send.sh NN "<location>"` sends the file and prints the video id.
4. Add the id to the playlist, then check privacyStatus, publishAt, madeForKids and processing on YouTube.

`uploadLimitExceeded` means the channel's daily limit is used up. Stop and try the next day.
The Gita series uses the same limit, so leave room for its 2 videos a day.
