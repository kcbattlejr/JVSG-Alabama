/**
 * Places the approved ADOW logo on the right of the Overview banner (rows 1-2).
 * Run after BuildOverview.ts; BuildOverview replaces the sheet, so run this again
 * after every rebuild. It changes nothing else and is safe to re-run.
 *
 * Logo files are not stored in the repository. Run `make_logo_script.py` to write
 * a local copy of this script with the logo embedded, and paste that copy into
 * Automate > New Script.
 */
const LOGO_BASE64 = "";
const LOGO_NAME = "ADOW logo";

function main(workbook: ExcelScript.Workbook) {
  if (!LOGO_BASE64) {
    throw new Error("No logo embedded. Use the copy produced by make_logo_script.py.");
  }
  const sheet = workbook.getWorksheet("Overview");
  if (!sheet) {
    throw new Error('Run BuildOverview.ts first: no "Overview" sheet.');
  }
  const old = sheet.getShape(LOGO_NAME);
  if (old) {
    old.delete();
  }
  const image = sheet.addImage(LOGO_BASE64);
  image.setName(LOGO_NAME);
  image.setAltTextTitle("Alabama Department of Workforce");
  image.setAltTextDescription("Alabama Department of Workforce logo");
  image.setLockAspectRatio(true);
  image.setHeight(52);
  const banner = sheet.getRange("N1:Q2");
  image.setTop(banner.getTop() + 8);
  image.setLeft(banner.getLeft() + banner.getWidth() - image.getWidth() - 12);
}
