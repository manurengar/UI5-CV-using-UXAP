import BlockBase from "sap/uxap/BlockBase";

const CareerBlock = BlockBase.extend("mrg.strada.SharedBlocks.Career.CareerBlock", {
	metadata: {
		views: {
			Collapsed: {
				viewName: "mrg.strada.SharedBlocks.Career.CareerBlock",
				type: "XML"
			},
			Expanded: {
				viewName: "mrg.strada.SharedBlocks.Career.CareerBlock",
				type: "XML"
			}
		}
	}
})

export default CareerBlock;

