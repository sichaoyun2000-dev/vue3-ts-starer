<template>
  <div class="page-preview-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>H5页面预览</span>
        </div>
      </template>

      <!-- H5预览容器 - 精确375px宽度模拟手机 -->
      <div class="h5-preview-wrapper">
        <div class="h5-device-frame">
          <div class="h5-screen">
            <!-- Checkout Page - 精确还原Figma设计 (375x812) -->
            <div class="checkout-page" data-node-id="1:1493">
              <!-- Status Bar -->
              <div class="status-bar" data-node-id="1:1563">
                <div class="status-bar-left">
                  <div class="status-time" data-node-id="1:1586">
                    <img :src="imgTime" alt="" />
                  </div>
                </div>
                <div class="status-bar-right" data-node-id="1:1569">
                  <img :src="imgRightSide" alt="" />
                </div>
              </div>

              <!-- Header -->
              <div class="header" data-node-id="1:1559">
                <div class="header-back" data-node-id="1:1560">
                  <img :src="imgIconChevronLeft" alt="" />
                </div>
                <span class="header-title" data-node-id="1:1562">Checkout</span>
              </div>

              <!-- Checkout Info -->
              <div class="checkout-info" data-node-id="1:1512">
                <!-- Shipping -->
                <div class="info-row" data-node-id="1:1513">
                  <span class="info-label">SHIPPING</span>
                  <div class="info-content">
                    <span class="info-value info-value-placeholder">Add shipping address</span>
                    <span class="info-chevron">
                      <img :src="imgIconChevronRight" alt="" />
                    </span>
                  </div>
                </div>

                <!-- Delivery -->
                <div class="info-row" data-node-id="1:1519">
                  <span class="info-label">DELIVERY</span>
                  <div class="info-content">
                    <div class="delivery-text">
                      <span>Free</span>
                      <span>Standard | 3-4 days </span>
                    </div>
                    <span class="info-chevron">
                      <img :src="imgIconChevronRight1" alt="" />
                    </span>
                  </div>
                </div>

                <!-- Payment -->
                <div class="info-row" data-node-id="1:1527">
                  <span class="info-label">PAYMENT</span>
                  <div class="info-content">
                    <span class="info-value">Visa *1234</span>
                    <span class="info-chevron">
                      <img :src="imgIconChevronRight1" alt="" />
                    </span>
                  </div>
                </div>

                <!-- Promos -->
                <div class="info-row" data-node-id="1:1533">
                  <span class="info-label">PROMOS</span>
                  <div class="info-content">
                    <span class="info-value info-value-placeholder">Apply promo code</span>
                    <span class="info-chevron">
                      <img :src="imgIconChevronRight1" alt="" />
                    </span>
                  </div>
                </div>

                <!-- Items -->
                <div class="items-section" data-node-id="1:1539">
                  <span class="info-label items-label">ITEMS</span>
                  <span class="items-header-desc">DESCRIPTION</span>
                  <span class="items-header-price">PRICE</span>

                  <!-- Item 1 -->
                  <div class="item-row" data-node-id="1:1543">
                    <div class="item-image">
                      <div class="item-image-bg"></div>
                      <img :src="imgImage" alt="" class="item-image-img" />
                    </div>
                    <div class="item-info">
                      <span class="item-brand">Brand </span>
                      <span class="item-name">Product name</span>
                      <span class="item-desc">Description</span>
                      <span class="item-qty">Quantity: 01</span>
                    </div>
                    <span class="item-price">$10.99</span>
                  </div>

                  <!-- Item 2 -->
                  <div class="item-row" data-node-id="1:1551">
                    <div class="item-image">
                      <div class="item-image-bg"></div>
                      <img :src="imgImage1" alt="" class="item-image-img" />
                    </div>
                    <div class="item-info">
                      <span class="item-brand">Brand </span>
                      <span class="item-name">Product name</span>
                      <span class="item-desc">Description</span>
                      <span class="item-qty">Quantity: 01</span>
                    </div>
                    <span class="item-price">$8.99</span>
                  </div>
                </div>
              </div>

              <!-- Price Summary -->
              <div class="price-summary" data-node-id="1:1499">
                <div class="price-row">
                  <span class="price-label">Subtotal (2)</span>
                  <span class="price-value">$19.98</span>
                </div>
                <div class="price-row">
                  <span class="price-label">Shipping total</span>
                  <span class="price-value">Free</span>
                </div>
                <div class="price-row">
                  <span class="price-label">Taxes</span>
                  <span class="price-value">$2.00</span>
                </div>
                <div class="price-row price-total">
                  <span class="price-label">Total</span>
                  <span class="price-value">$21.98</span>
                </div>
              </div>

              <!-- Bottom Button -->
              <div class="bottom-button" data-node-id="1:1494">
                <div class="button-place-order" data-node-id="1:1497">
                  <span class="button-text">Place order</span>
                </div>
                <div class="home-indicator" data-node-id="1:1495">
                  <div class="home-indicator-bar" data-node-id="1:1496"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// Figma 设计资源图片
const imgImage = 'https://www.figma.com/api/mcp/asset/31bf389d-9fe2-4e73-9bfc-6e6ad96f12c9'
const imgImage1 = 'https://www.figma.com/api/mcp/asset/68cf8bcb-17fd-475b-ba70-166f98f951aa'
const imgIconChevronRight = 'https://www.figma.com/api/mcp/asset/169858ce-b49f-46db-ac44-87b127bf1c65'
const imgIconChevronRight1 = 'https://www.figma.com/api/mcp/asset/41818e39-2648-45f0-b55a-3b8b27689635'
const imgIconChevronLeft = 'https://www.figma.com/api/mcp/asset/4cb1eaa5-6633-4c68-acc7-9e6552367729'
const imgRightSide = 'https://www.figma.com/api/mcp/asset/0071a41b-66c3-4bec-a365-c219490c9295'
const imgTime = 'https://www.figma.com/api/mcp/asset/5336dde0-713c-4754-b451-a99c67ca21de'
</script>

<style scoped lang="scss">
.page-preview-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
  }

  .h5-preview-wrapper {
    display: flex;
    justify-content: center;
    padding: 20px;
    background: #f5f7fa;
    border-radius: 8px;
  }

  .h5-device-frame {
    width: 375px;
    height: 812px;
    background: #fff;
    border-radius: 32px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    overflow: hidden;
    border: 8px solid #1a1a1a;
    position: relative;
  }

  .h5-screen {
    width: 375px;
    height: 812px;
    position: relative;
    overflow: hidden;
    background: #fff;
  }

  // ========== Checkout Page - 精确还原Figma设计 (375x812) ==========
  .checkout-page {
    position: relative;
    width: 375px;
    height: 812px;
    background: #fff;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  // ========== Status Bar (44px height) ==========
  .status-bar {
    position: absolute;
    left: 0;
    top: 0;
    width: 375px;
    height: 44px;
    overflow: clip;

    .status-bar-left {
      position: absolute;
      left: 21px;
      top: 12px;
    }

    .status-time {
      position: absolute;
      left: 21px;
      top: 12px;
      width: 54px;
      height: 21px;

      img {
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        max-width: none;
      }
    }

    .status-bar-right {
      position: absolute;
      right: 14.67px;
      top: 17.33px;
      width: 66.66px;
      height: 11.34px;

      img {
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        max-width: none;
      }
    }
  }

  // ========== Header (42px height) ==========
  .header {
    position: absolute;
    left: 0;
    top: 44px;
    width: 375px;
    height: 42px;
    background: #fff;
    border-bottom: 0.5px solid #e6e6e6;
    overflow: clip;

    .header-back {
      position: absolute;
      left: 16px;
      top: 50%;
      width: 24px;
      height: 24px;
      transform: translateY(-50%);

      img {
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        max-width: none;
      }
    }

    .header-title {
      position: absolute;
      left: calc(50% + 0.5px);
      top: calc(50% - 11.75px);
      transform: translateX(-50%);
      font-family: 'Inter', sans-serif;
      font-weight: 600;
      font-size: 17px;
      line-height: 1.4;
      letter-spacing: -0.34px;
      color: #000;
      text-align: center;
      white-space: nowrap;
    }
  }

  // ========== Checkout Info ==========
  .checkout-info {
    position: absolute;
    left: 0;
    top: 86px;
    width: 375px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .info-row {
    width: 100%;
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 16px;
    border-bottom: 0.5px solid #e6e6e6;
    overflow: clip;
    flex-shrink: 0;

    .info-label {
      width: 100px;
      flex-shrink: 0;
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 12px;
      line-height: 20px;
      color: #000;
    }

    .info-content {
      flex: 1 0 0;
      min-width: 0;
      min-height: 20px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .info-value {
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      font-size: 14px;
      line-height: 1.4;
      color: #000;
    }

    .info-value-placeholder {
      color: rgba(0, 0, 0, 0.5);
    }

    .info-chevron {
      width: 20px;
      height: 20px;
      flex-shrink: 0;

      img {
        display: block;
        width: 100%;
        height: 100%;
        max-width: none;
      }
    }

    .delivery-text {
      display: flex;
      flex-direction: column;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      font-size: 14px;
      line-height: 1.4;
      color: #000;

      span:first-child {
        margin-bottom: 0;
      }
    }
  }

  // ========== Items Section ==========
  .items-section {
    position: relative;
    width: 375px;
    height: 252px;
    flex-shrink: 0;
    border-bottom: 0.5px solid #e6e6e6;
    overflow: clip;

    .items-label {
      position: absolute;
      left: 16px;
      top: 16px;
    }

    .items-header-desc {
      position: absolute;
      left: 128px;
      top: 16px;
      width: 100px;
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 12px;
      line-height: 20px;
      color: #000;
    }

    .items-header-price {
      position: absolute;
      right: 16px;
      top: 16px;
      width: 100px;
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 12px;
      line-height: 20px;
      color: #000;
      text-align: right;
    }
  }

  .item-row {
    position: absolute;
    left: 16px;
    width: 343px;
    height: 84px;
    overflow: clip;

    &:first-of-type {
      top: 52px;
    }

    &:last-of-type {
      top: 152px;
    }

    .item-image {
      position: absolute;
      left: 0;
      top: 0;
      width: 84px;
      height: 84px;
      border-radius: 8px;

      .item-image-bg {
        position: absolute;
        inset: 0;
        background: #f7f7f7;
        border-radius: 8px;
      }

      .item-image-img {
        position: absolute;
        width: 100%;
        height: 100%;
        max-width: none;
        object-fit: cover;
        border-radius: 8px;
      }
    }

    .item-info {
      position: absolute;
      left: 112px;
      top: 0;
      width: 148px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      align-items: flex-start;
      overflow: clip;
      text-overflow: ellipsis;

      .item-brand {
        width: 100%;
        overflow: hidden;
        font-family: 'Inter', sans-serif;
        font-weight: 400;
        font-size: 12px;
        line-height: 1.5;
        color: rgba(0, 0, 0, 0.5);
      }

      .item-name,
      .item-desc,
      .item-qty {
        width: 100%;
        overflow: hidden;
        font-family: 'Inter', sans-serif;
        font-weight: 400;
        font-size: 14px;
        line-height: 1.4;
        color: #000;
      }
    }

    .item-price {
      position: absolute;
      right: 0;
      top: 10px;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      font-size: 14px;
      line-height: 1.4;
      color: #000;
      text-align: right;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  // ========== Price Summary ==========
  .price-summary {
    position: absolute;
    left: 16px;
    top: 582px;
    width: 343px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;

    .price-row {
      width: 100%;
      display: grid;
      grid-template-columns: max-content max-content;
      justify-content: space-between;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      font-size: 14px;
      line-height: 1.4;
      color: #000;

      .price-label {
        text-align: left;
      }

      .price-value {
        text-align: right;
      }
    }

    .price-total {
      font-weight: 500;
    }
  }

  // ========== Bottom Button ==========
  .bottom-button {
    position: absolute;
    left: 50%;
    bottom: 0;
    width: 375px;
    height: 98px;
    transform: translateX(-50%);
    background: #fff;
    border-top: 0.5px solid #e6e6e6;
    overflow: clip;

    .button-place-order {
      position: absolute;
      left: 50%;
      top: 11.5px;
      width: 343px;
      padding: 14px 24px;
      background: #000;
      border-radius: 8px;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);

      .button-text {
        font-family: 'Inter', sans-serif;
        font-weight: 500;
        font-size: 16px;
        line-height: 1.5;
        color: #fff;
        white-space: nowrap;
      }
    }

    .home-indicator {
      position: absolute;
      left: 50%;
      bottom: 0;
      width: 375px;
      height: 34px;
      transform: translateX(-50%);

      .home-indicator-bar {
        position: absolute;
        left: calc(50% + 0.5px);
        bottom: 8px;
        width: 134px;
        height: 5px;
        background: #000;
        border-radius: 100px;
        transform: translateX(-50%);
      }
    }
  }
}
</style>
