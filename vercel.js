function doGet(e) {
  return HtmlService.createTemplateFromFile('Index') // ชื่อไฟล์ HTML หลักของคุณ
    .evaluate()
    .setTitle('ระบบบัญชีและบริหารกิจการ')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}