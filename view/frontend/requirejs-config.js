var config = {
    map: {
        '*': {
            'qtyUpdate': 'Haerriz_QtyUpdate/js/view/qty-update'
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
