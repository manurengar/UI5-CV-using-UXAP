import BlockBase from "sap/uxap/BlockBase";

const CareerBlock = BlockBase.extend("mrg.strada.SharedBlocks.Certifications.CertificationBlock", {
  metadata: {
    views: {
      Collapsed: {
        viewName: "mrg.strada.SharedBlocks.Certifications.CertificationBlock",
        type: "XML"
      },
      Expanded: {
        viewName: "mrg.strada.SharedBlocks.Certifications.CertificationBlock",
        type: "XML"
      }
    }
  }
})

export default CareerBlock;

