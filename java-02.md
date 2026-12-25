# Java 2 · AAB RideShare Mobile

## 1. Problemi

Në skenarin e ushtrimit, Arta kërkon udhëtim drejt AAB-së dhe Dreni ka dy vende të lira. Arta duhet të gjejë një nisje që i përshtatet dhe të dijë kur Dreni ia ka konfirmuar vendin.

## 2. Përdoruesit

- **Arta, pasagjere** · Krahason udhëtimet, kontrollon pikën e takimit dhe kërkon një vend.
- **Dreni, shofer** · Ofron dy vende në udhëtimin e vet. Ai shqyrton kërkesën dhe e pranon kur ka ende një vend të lirë.

## 3. Tri ekranet e skicës

| Ekrani | Çfarë shfaq | Veprimi në skicë |
| --- | --- | --- |
| **Lista e udhëtimeve** | Një kartë për secilin udhëtim me nisjen, destinacionin, datën, orën dhe vendet e lira. | Prek kartën e udhëtimit për të hapur detajet. |
| **Detajet e udhëtimit** | Rrugën, datën dhe orën, pikën e takimit, shoferin dhe vendet e lira. | Prek **Kërko një vend**. Kur ka zero vende, shfaqet **Nuk ka vende të lira** dhe butoni çaktivizohet. |
| **Kërkesa në pritje** | Përmbledhjen e udhëtimit, statusin **Në pritje** dhe mesazhin **Kërkesa u dërgua. Po pret përgjigjen e shoferit.** | Kthehu te lista me **Te udhëtimet**. Kur shoferi e pranon kërkesën, statusi i saj bëhet **E konfirmuar**. |

Lidhi ekranet në skicë sipas rrjedhës **Lista → Detajet → Kërkesa në pritje**. Shëno kartën dhe butonin që hapin ekranet pasuese dhe vizato gjendjen e detajeve për zero vende. Fotografoje skicën dhe ruaje si `skica.jpg` ose `skica.png` për dorëzimin e Javës 2. [Udhëzimet e ushtrimit](https://arbenl.github.io/lendet/2026-2027/mobile/java-02/prezantimi-ushtrimeve.html)

## 4. Tri veçoritë e MVP-së

1. Shfletimi i listës së udhëtimeve drejt AAB-së.
2. Hapja e detajeve të udhëtimit të zgjedhur.
3. Kërkesa për një vend dhe shfaqja e statusit deri te konfirmimi i shoferit.

## 5. Jashtë MVP-së

Pagesat online, hartat dhe GPS-i në kohë reale, chat-i, push notifications dhe ekrani i publikimit të udhëtimeve nga shoferi.

## 6. Si do ta provoj skicën

Jepja skicën një kolegu dhe kërkoji të gjejë një udhëtim drejt AAB-së dhe të kërkojë një vend. Lëre të zgjedhë vetë ku të prekë. Pastaj pyete çfarë statusi ka kërkesa dhe çfarë duhet të ndodhë më pas. Përsërite me një udhëtim që ka zero vende.

| Skenari i planifikuar | Rezultati i pritur |
| --- | --- |
| Udhëtim me dy vende të lira | Kolegu hap detajet dhe dërgon kërkesën për një vend. Në fund identifikon statusin **Në pritje** dhe pret konfirmimin e shoferit. |
| Udhëtim pa vende të lira | Kolegu dallon mesazhin **Nuk ka vende të lira**. Butoni është i çaktivizuar dhe rrjedha ndalet te detajet. |

**Parashikimi im para provës** · [Shëno ku mendon se do të ndalet kolegu dhe si mendon se do ta kuptojë statusin **Në pritje**.]

## 7. Vëzhgimet dhe përmirësimi pas provës

- **Kërkesa me vende të lira** · [Shëno hapat që ndoqi kolegu dhe ku pati paqartësi.]
- **Udhëtimi pa vende të lira** · [Shëno si e dalloi kolegu që nuk mund të kërkonte vend.]
- **Një ndryshim në skicë ose plan** · [Shëno çfarë ndryshove pas provës dhe cili vëzhgim të çoi te ndryshimi.]

## 8. Ndihma nga AI

U përdor Codex për draftin e planit, përshkrimin e ekraneve dhe formulimin e rezultateve të pritshme të provës.
