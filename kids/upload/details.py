"""Builds the YouTube details (title, description, tags, date) for every kids Short.
Usage: python3 kids/upload/details.py > details.json, or details.py NN for one request body   (dates and India times come from PLAN.md)"""
import json, re, subprocess, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
K = Path(__file__).resolve().parents[1]
D = {
 "01": ("1 se 5 tak ke number, aur har number ke andar chhupi hai ek mazedaar drawing! Pinku Pencil ke saath number likho aur use picture bana do.", "number likhna 1 se 5, drawing, soch aur kalpana", "Har number ke baad video rokiye aur bachche ko kagaz par banane dijiye.", "number drawing,1 to 5 numbers,ginti,easy drawing"),
 "02": ("6 se 10 tak ke number bhi ban gaye drawing! Dekho kaun sa number kya banta hai.", "number likhna 6 se 10, drawing, dhyan se dekhna", "Bachche se poochhiye: is number se aur kya ban sakta hai?", "number drawing,6 to 10 numbers,ginti,easy drawing"),
 "03": ("Kaun sa khana roz khayen, aur kaun sa kabhi kabhi? Pinku ke saath bolo: Haan ji haan, ya Na ji na!", "achhe khane ki pehchaan, phal aur sabzi ke naam", "Aaj ki plate dikha kar poochhiye: roz wala khana, ya kabhi kabhi wala?", "healthy food,good habits,fruits and vegetables,khana"),
 "04": ("Chalo chidiyaghar! Sher, haathi, bandar aur bahut saare jaanwar tumhara intezaar kar rahe hain.", "jaanwaron ke naam aur unki pehchaan", "Har jaanwar ki awaaz aur chaal ki nakal saath mein kijiye.", "zoo animals,animals names,jaanwar,chidiyaghar"),
 "05": ("Ye parchhai kiski hai? Jaldi socho, 3 tak ginti hogi aur jawab aa jayega!", "dhyan se dekhna, sochna aur pehchanna", "Raat ko torch se deewar par haath ki parchhai banaiye.", "shadow quiz,guess the shadow,parchhai,brain game"),
 "06": ("Bandar bhaiya ko lagi bhookh! Chalo ginte hain, 1 se 10 tak kele.", "1 se 10 tak ginti", "Ghar mein kele, biscuit ya khilaune 10 tak ginwaiye.", "counting 1 to 10,ginti,numbers for kids,monkey bananas"),
 "07": ("A se Z tak poori ABCD, har letter ke saath ek pyaari picture!", "A se Z letters aur unse shuru hone wale shabd", "Bachche ke naam ka pehla letter aaye to zor se taali bajaiye.", "abcd,alphabet,a to z,phonics,a for apple"),
 "08": ("Ye kaun sa rang hai? Laal, peela, neela, hara: Pinku ke saath rang pehchano!", "rangon ke naam Hindi aur English mein", "Ghar mein ek rang chuniye aur us rang ki 3 cheezen dhoondhwaiye.", "colours,colors for kids,rang,learn colours"),
 "09": ("Naya saal aa gaya! Pinku ke saath 2027 ke liye 5 pyaare vaade karo.", "achhi aadatein aur naye saal ka sankalp", "Paanchon vaade kagaz par likh kar deewar par lagaiye.", "happy new year 2027,new year for kids,good habits,naya saal"),
 "10": ("Makar Sankranti aayi, patang udaayi! Chalo rang birangi patang banate hain.", "Makar Sankranti ka tyohaar, patang ki drawing", "Rangeen kagaz se chhoti patang banaiye, aur patang hamesha badon ke saath hi udaiye.", "makar sankranti,kite drawing,patang,uttarayan"),
 "11": ("Chhota sa chuha, bada sa sher! Dekho nanhe dost ne kaise madad ki.", "madad karna, aur kisi ko chhota na samajhna", "Kahani ke baad poochhiye: aaj tumne kiski madad ki?", "sher aur chuha,lion and mouse,moral story,hindi kahani"),
 "12": ("Keetanu bhagao, haath dho lo! 5 aasaan step mein haath chamkao.", "haath dhone ka sahi tareeka", "Khane se pehle ye video chala kar saath mein haath dhoiye.", "hand wash,haath dhona,good habits,hygiene for kids"),
 "13": ("A bana Tent, B bani Bee, C bana Chaand, D bani Machhli, E bani Kanghi! Letter likho aur use drawing bana do.", "A B C D E likhna aur drawing", "Pehle ungli se hawa mein letter banwaiye, phir kagaz par.", "letter drawing,alphabet drawing,a b c d e,easy drawing"),
 "14": ("Mini khargosh aur Chintu gilahri ko mila sirf ek seb! Ab kaun khayega?", "mil baant ke khana aur dosti", "Ek phal ke do hisse kijiye aur bachche se doston mein baantne ko kahiye.", "sharing is caring,sharing story,moral story,hindi kahani"),
 "15": ("Dantu Daant ganda ho gaya! Chalo brush karke use chamkate hain. Shuk shuk shuk!", "brush karne ka tareeka, subah aur raat dono time", "Brush karte waqt yahi video chalaiye.", "brush your teeth,brushing for kids,good habits,daant"),
 "16": ("F bana Flag, G bani Ghadi, H bana House, I bani Mombatti, J bani Chhatri! Jaadu dekho.", "F G H I J likhna aur drawing", "Poochhiye: J se aur kya ban sakta hai?", "letter drawing,alphabet drawing,f g h i j,easy drawing"),
 "17": ("Tez khargosh aur dheema kachhua, race mein kaun jeetega? Suno mazedaar kahani!", "koshish karte rehna, ghamand na karna", "Ghar mein kachhue wali dheemi race lagaiye. Bahut mazaa aata hai!", "kachhua aur khargosh,rabbit and tortoise,moral story,hindi kahani"),
 "18": ("Dadaji ke khet mein kaun kaun rehta hai? Gaay, murga, bakri, ghoda: sabki awaaz pehchano!", "khet ke jaanwaron ke naam aur awaaz", "Aap awaaz nikaliye, bachcha jaanwar ka naam bataye.", "farm animals,animal sounds,jaanwar ki awaaz,cow dog duck"),
 "19": ("Eent se nahi, shapes se bana ghar! Gol, chaukor aur tikon se kya kya banta hai, dekho.", "shapes ke naam: square, triangle, rectangle, circle, oval, star", "Ghar mein gol, chaukor aur tikon cheezen dhoondhiye.", "shapes for kids,shapes drawing,house drawing,circle square triangle"),
 "20": ("Aankh, naak, kaan, haath, pair! Jo Pinku bole, use chhoo kar dikhao.", "shareer ke angon ke naam aur unka kaam", "Saath mein khade hokar har ang ko chhu kar dikhaiye.", "body parts,shareer ke ang,parts of body,aankh naak kaan"),
 "21": ("Batti Raja kehte hain: Laal pe ruko, peele pe taiyaar, hare pe chalo! Saath mein khelo statue game.", "traffic light ke rang aur sadak ki suraksha", "Ghar mein laal aur hara kagaz dikha kar ye khel kheliye.", "traffic light,road safety,laal peela hara,traffic rules"),
 "22": ("K bana Naachta Dost, L bana Joota, M bana Pahad, N bana Tohfa, O bana Panda! Tum bhi banao.", "K L M N O likhna aur drawing", "Bachche ki drawing par taareekh likh kar sambhal kar rakhiye.", "letter drawing,alphabet drawing,k l m n o,panda drawing"),
 "23": ("Pyaase kauwe ko mila ghada, par paani bahut neeche! Ab wo kya karega?", "dimaag lagana aur koshish karna", "Glass mein thoda paani aur chhote patthar daal kar dikhaiye. Ye badon ke saath hi kijiye.", "pyaasa kauwa,thirsty crow,moral story,hindi kahani"),
 "24": ("Pon pon! Chhuk chhuk! Zoom! Paheli suno aur gaadi pehchano.", "gaadiyon ke naam aur awaaz", "Raste mein dikhne wali gaadiyon ke naam bachche se poochhiye.", "vehicles for kids,gaadiyan,bus train plane,vehicle sounds"),
 "25": ("Brrr! Bhaalu bhai ko lag rahi hai thand. Chalo use garam kapde pehnate hain!", "sardi ke kapdon ke naam", "Bachche ko apne moze aur topi khud pehenne dijiye.", "winter clothes,sardi ke kapde,winter season,coat gloves socks"),
 "26": ("Pinku ke paas hain 5 jaadui shabd! Please, Thank You, Sorry, Excuse Me aur Namaste.", "achhe vyavhaar ke shabd", "Aaj ghar mein ginti rakhiye, kisne kitne jaadui shabd bole.", "good manners,please sorry thank you,magic words,achhi aadatein"),
 "27": ("26 January special! Chalo apna pyaara Tiranga banate hain, aur jaante hain har rang ka matlab.", "Tirange ke rang, Ashok Chakra ki 24 teeliyan, jhande ka samman", "Kesari, safed aur hare crayon lekar saath mein banaiye.", "tiranga drawing,republic day,26 january,indian flag drawing"),
 "28": ("Mor, Baagh, Kamal, Aam aur Bargad! Bharat ke 5 khaas nishaan pehchano.", "Bharat ke rashtriya pakshi, pashu, phool, phal aur ped", "Har nishaan ki ek drawing bana kar deewar par lagaiye.", "national symbols of india,rashtriya chinh,republic day,peacock tiger lotus"),
 "29": ("P bana Parrot, Q bana Chuha, R bani Rani, S bana Snake, T bani Table! Kaun sa letter sabse mazedaar?", "P Q R S T likhna aur drawing", "Bachche ke naam ke pehle letter se nayi drawing banwaiye.", "letter drawing,alphabet drawing,p q r s t,parrot drawing"),
 "30": ("Shhh, raat ho gayi. Chanda mama aa gaye. Murgi, billi, haathi, khargosh sab so gaye. Ab tumhari baari.", "dheere saans lena aur aaram se sona", "Light kam karke, awaaz dheemi karke sone se pehle chalaiye.", "bedtime story,lori,chanda mama,good night for kids"),
}
SERIES = "Pinku Pencil Ki Jaadui Pathshala"
def main():
    plan = (K / "PLAN.md").read_text()
    dates = {n: (d, t) for d, t, n in re.findall(r"^\| (\d+ \w{3}) \| (\d\d:\d\d) \| (\d\d) ", plan, re.M)}
    out = []
    for ep in sorted((K / "episodes").glob("*.mjs")):
        n = ep.name[:2]; hook, learn, tip, tags = D[n]
        title = subprocess.run(["node", "--input-type=module", "-e", f"console.log((await import({json.dumps(ep.as_uri())})).default.youtubeTitle)"], capture_output=True, text=True, check=True).stdout.strip()
        date, clock = dates[n]; day, mon = date.split(); year = 2026 if mon == "Dec" else 2027
        when = datetime.strptime(f"{day} {mon} {year} {clock}", "%d %b %Y %H:%M").replace(tzinfo=timezone(timedelta(hours=5, minutes=30)))
        words = [t.strip() for t in tags.split(",")]
        hashes = " ".join("#" + re.sub(r"\W", "", t.title()) for t in words[:2])
        desc = (f"{hook}\n\n📚 Bachche kya seekhenge: {learn}\n👶 Kiske liye: Nursery, LKG (Junior KG) aur UKG (Senior KG)\n👨‍👩‍👧 Mummy Papa ke liye tip: {tip}\n\n"
                f"✏️ Ye video \"{SERIES}\" series ka hissa hai. Whiteboard drawing, aasaan Hindi aur dher saari masti!\n\n#Shorts #HindiKids {hashes}\n\n"
                "Credits: kuch chitra Microsoft Fluent Emoji (MIT License) par aadharit hain.")
        allt = words + ["hindi kids video", "nursery", "lkg", "ukg", "preschool learning", "whiteboard drawing", "pinku pencil"]
        assert len(title) <= 100 and "<" not in desc and len(desc) < 4500 and sum(len(t) + 3 for t in allt) < 480, n
        out.append({"n": n, "file": ep.stem + ".mp4", "publishAt": when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "ist": when.strftime("%d %b %Y %H:%M"),
                    "snippet": {"title": title, "description": desc, "tags": allt, "categoryId": "27", "defaultLanguage": "hi", "defaultAudioLanguage": "hi"}})
    if len(sys.argv) > 1:  # details.py NN: the request body for one video
        o = next(x for x in out if x["n"] == sys.argv[1])
        status = {"privacyStatus": "private", "publishAt": o["publishAt"], "selfDeclaredMadeForKids": True, "embeddable": True, "license": "youtube"}
        if datetime.fromisoformat(o["publishAt"].replace("Z", "+00:00")) < datetime.now(timezone.utc) + timedelta(minutes=15):
            sys.exit(f"{n}: slot {o['ist']} has passed. Move it to a free slot in PLAN.md first.")
        print(json.dumps({"snippet": o["snippet"], "status": status}, ensure_ascii=False))
    else: json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
if __name__ == "__main__": main()
