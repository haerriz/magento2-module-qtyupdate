var config = {
    map: {
        '*': {
            'qtyUpdate': 'Haerriz_QtyUpdate/js/view/qty-update',
            'Magento_Checkout/template/minicart/item/default.html': 'Haerriz_QtyUpdate/template/minicart/item/default.html'
        }
    },
    config: {
        mixins: {
            'Magento_Checkout/js/action/update-shopping-cart': {
                'Haerriz_QtyUpdate/js/action/update-shopping-cart-mixin': true
            }
        }
    }
};
