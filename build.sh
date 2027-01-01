#!/bin/bash
# builds telefon.apk from the unpacked CarLink
set -e; unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS; T=/home/claude/tel; AJ=/usr/lib/android-sdk/platforms/android-23/android.jar; rm -rf /tmp/h; mkdir -p /tmp/h/s /tmp/h/c
javac -nowarn -Xlint:-options --release 8 -cp $AJ -d /tmp/h/s $(find $T/stub -name '*.java'); javac -Xlint:-options --release 8 -cp $AJ:/tmp/h/s -d /tmp/h/c $(find $T/java -name '*.java'); dalvik-exchange --dex --output=/tmp/h/helper.dex /tmp/h/c
cd /home/claude/cl/t; rm -rf w; cp -r d w; python3 $T/sdelat.py w ../f/ttf; java -jar apktool.jar b w -f -o p0.apk; N=$(unzip -l p0.apk | grep -c ' classes[0-9]*\.dex'); cp /tmp/h/helper.dex /tmp/h/classes$((N+1)).dex; (cd /tmp/h && zip -q /home/claude/cl/t/p0.apk classes$((N+1)).dex)
zipalign -f 4 p0.apk p1.apk; apksigner sign --key /home/claude/key/platform.pk8 --cert /home/claude/key/platform.x509.pem --out $T/telefon.apk p1.apk; unzip -l $T/telefon.apk | grep dex; aapt dump badging $T/telefon.apk 2>/dev/null | head -1
