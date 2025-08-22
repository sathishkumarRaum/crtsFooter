import * as React from "react";
import * as ReactDom from "react-dom";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
import CrtsFooter from "./components/CrtsFooter";
import { ICrtsFooterProps } from "./components/ICrtsFooterProps";
import { SPHttpClient } from "@microsoft/sp-http";

export default class CrtsFooterWebPart extends BaseClientSideWebPart<ICrtsFooterProps> {
  private footeritems: ICrtsFooterProps[] = [];

  public render(): void {
    const element: React.ReactElement<ICrtsFooterProps> = React.createElement(
      CrtsFooter,
      {
        Phone: this.footeritems[0]?.Phone,
        Email: this.footeritems[0]?.Email,
        Address: this.footeritems[0]?.Address,
        Twitter: this.footeritems[0]?.Twitter,
        Facebook: this.footeritems[0]?.Facebook,
        Youtube: this.footeritems[0]?.Youtube,
        LinkedIn: this.footeritems[0]?.LinkedIn,
        Instagram: this.footeritems[0]?.Instagram,
        Thread: this.footeritems[0]?.Thread,
      } as ICrtsFooterProps
    );

    ReactDom.render(element, this.domElement);
  }

  protected onInit(): Promise<void> {
    return super.onInit().then(() => {
      this.getlistitems();
    });
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  private getlistitems(): void {
    const listName = "CRTSHeadFooter";
    //const columnName = "Title";
    const siteurl = this.context.pageContext.web.absoluteUrl;
    this.context.spHttpClient
      .get(
        `${siteurl}/_api/web/lists/getbytitle('${listName}')/items`,
        SPHttpClient.configurations.v1
      )
      .then((res) => res.json())
      .then((data) => {
        const items: ICrtsFooterProps[] = data.value;
        items.forEach((item: any) => {
          if (item.Title === "Footer") {
            console.log(item);
            this.footeritems.push({
              Phone: item.Phone,
              Email: item.Email,
              Address: item.Address,
              Twitter: {
                Description: item.Twitter.Description,
                Url: item.Twitter.Url,
              },
              Facebook: {
                Description: item.Facebook.Description,
                Url: item.Facebook.Url,
              },
              Youtube: {
                Description: item.Youtube.Description,
                Url: item.Youtube.Url,
              },
              LinkedIn: {
                Description: item.Linkedin.Description,
                Url: item.Linkedin.Url,
              },
              Instagram: {
                Description: item.Instagram.Description,
                Url: item.Instagram.Url,
              },
              Thread: {
                Description: item.Thread.Description,
                Url: item.Thread.Url,
              },
            });
          }
        });
        this.render();
      });
  }
}
