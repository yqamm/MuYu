if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MailRow_Params {
    mail?: MailMessage;
    selectionMode?: boolean;
    selected?: boolean;
    onOpen?: (mail: MailMessage) => void;
    onToggleSelect?: (mail: MailMessage) => void;
    onEnterMulti?: (mail: MailMessage) => void;
    getSelectedMails?: () => Array<MailMessage>;
    onSetStar?: (mails: Array<MailMessage>, starred: boolean) => void;
    onMoveGroup?: (mails: Array<MailMessage>) => void;
    onShare?: (mails: Array<MailMessage>) => void;
    onExport?: (mails: Array<MailMessage>) => void;
    onDelete?: (mails: Array<MailMessage>) => void;
}
import { CARD_RADIUS } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { formatListTime, initialOf, toneColor } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
import { MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
export class MailRow extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__mail = new SynchedPropertyObjectOneWayPU(params.mail, this, "mail");
        this.__selectionMode = new SynchedPropertySimpleOneWayPU(params.selectionMode, this, "selectionMode");
        this.__selected = new SynchedPropertySimpleOneWayPU(params.selected, this, "selected");
        this.onOpen = () => {
        };
        this.onToggleSelect = () => {
        };
        this.onEnterMulti = () => {
        };
        this.getSelectedMails = () => {
            return [];
        };
        this.onSetStar = () => {
        };
        this.onMoveGroup = () => {
        };
        this.onShare = () => {
        };
        this.onExport = () => {
        };
        this.onDelete = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MailRow_Params) {
        if (params.mail === undefined) {
            this.__mail.set(new MailMessage());
        }
        if (params.selectionMode === undefined) {
            this.__selectionMode.set(false);
        }
        if (params.selected === undefined) {
            this.__selected.set(false);
        }
        if (params.onOpen !== undefined) {
            this.onOpen = params.onOpen;
        }
        if (params.onToggleSelect !== undefined) {
            this.onToggleSelect = params.onToggleSelect;
        }
        if (params.onEnterMulti !== undefined) {
            this.onEnterMulti = params.onEnterMulti;
        }
        if (params.getSelectedMails !== undefined) {
            this.getSelectedMails = params.getSelectedMails;
        }
        if (params.onSetStar !== undefined) {
            this.onSetStar = params.onSetStar;
        }
        if (params.onMoveGroup !== undefined) {
            this.onMoveGroup = params.onMoveGroup;
        }
        if (params.onShare !== undefined) {
            this.onShare = params.onShare;
        }
        if (params.onExport !== undefined) {
            this.onExport = params.onExport;
        }
        if (params.onDelete !== undefined) {
            this.onDelete = params.onDelete;
        }
    }
    updateStateVars(params: MailRow_Params) {
        this.__mail.reset(params.mail);
        this.__selectionMode.reset(params.selectionMode);
        this.__selected.reset(params.selected);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mail.purgeDependencyOnElmtId(rmElmtId);
        this.__selectionMode.purgeDependencyOnElmtId(rmElmtId);
        this.__selected.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mail.aboutToBeDeleted();
        this.__selectionMode.aboutToBeDeleted();
        this.__selected.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __mail: SynchedPropertySimpleOneWayPU<MailMessage>;
    get mail() {
        return this.__mail.get();
    }
    set mail(newValue: MailMessage) {
        this.__mail.set(newValue);
    }
    private __selectionMode: SynchedPropertySimpleOneWayPU<boolean>;
    get selectionMode() {
        return this.__selectionMode.get();
    }
    set selectionMode(newValue: boolean) {
        this.__selectionMode.set(newValue);
    }
    private __selected: SynchedPropertySimpleOneWayPU<boolean>;
    get selected() {
        return this.__selected.get();
    }
    set selected(newValue: boolean) {
        this.__selected.set(newValue);
    }
    private onOpen: (mail: MailMessage) => void;
    private onToggleSelect: (mail: MailMessage) => void;
    private onEnterMulti: (mail: MailMessage) => void;
    private getSelectedMails: () => Array<MailMessage>;
    private onSetStar: (mails: Array<MailMessage>, starred: boolean) => void;
    private onMoveGroup: (mails: Array<MailMessage>) => void;
    private onShare: (mails: Array<MailMessage>) => void;
    private onExport: (mails: Array<MailMessage>) => void;
    private onDelete: (mails: Array<MailMessage>) => void;
    private fromText(): string {
        if (this.mail.fromName.length > 0) {
            return this.mail.fromName;
        }
        if (this.mail.fromAddress.length > 0) {
            return this.mail.fromAddress;
        }
        return '(未知发件人)';
    }
    private previewText(): string {
        if (this.mail.preview.length > 0) {
            return this.mail.preview;
        }
        if (this.mail.bodyLoaded) {
            if (this.mail.textBody.length > 0) {
                const oneLine: string = this.mail.textBody.replace(/\s+/g, ' ');
                return oneLine.length > 140 ? oneLine.substring(0, 140) : oneLine;
            }
            return '（无正文）';
        }
        return '点开可加载邮件正文';
    }
    singleMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
            Menu.font({ size: 15, weight: FontWeight.Regular });
            Menu.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.mail.starred) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        MenuItem.create({ content: '收藏邮件' });
                        MenuItem.onClick(() => {
                            this.onSetStar([this.mail], true);
                        });
                    }, MenuItem);
                    MenuItem.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        MenuItem.create({ content: '取消收藏' });
                        MenuItem.onClick(() => {
                            this.onSetStar([this.mail], false);
                        });
                    }, MenuItem);
                    MenuItem.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '邮件多选' });
            MenuItem.onClick(() => {
                this.onEnterMulti(ObservedObject.GetRawObject(this.mail));
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '分享邮件' });
            MenuItem.onClick(() => {
                this.onShare([this.mail]);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '移动分组' });
            MenuItem.onClick(() => {
                this.onMoveGroup([this.mail]);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '导出文本' });
            MenuItem.onClick(() => {
                this.onExport([this.mail]);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '删除邮件' });
            MenuItem.contentFontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            MenuItem.onClick(() => {
                this.onDelete([this.mail]);
            });
        }, MenuItem);
        MenuItem.pop();
        Menu.pop();
    }
    batchMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
            Menu.font({ size: 15, weight: FontWeight.Regular });
            Menu.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '收藏邮件' });
            MenuItem.onClick(() => {
                this.onSetStar(this.getSelectedMails(), true);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '取消收藏' });
            MenuItem.onClick(() => {
                this.onSetStar(this.getSelectedMails(), false);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '移动分组' });
            MenuItem.onClick(() => {
                this.onMoveGroup(this.getSelectedMails());
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '分享邮件' });
            MenuItem.onClick(() => {
                this.onShare(this.getSelectedMails());
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '删除邮件' });
            MenuItem.contentFontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            MenuItem.onClick(() => {
                this.onDelete(this.getSelectedMails());
            });
        }, MenuItem);
        MenuItem.pop();
        Menu.pop();
    }
    rowContextMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectionMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.batchMenu.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.singleMenu.bind(this)();
                });
            }
        }, If);
        If.pop();
    }
    moreButton(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(34);
            Row.height(40);
            Row.justifyContent(FlexAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.singleMenu.call(this);
                } });
            Row.accessibilityText('更多操作');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777258, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Image.width(20);
            Image.height(20);
            Image.objectFit(ImageFit.Contain);
            Image.fillColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: 12, right: 6, top: 12, bottom: 12 });
            Row.backgroundColor(this.selected ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(CARD_RADIUS);
            Row.alignItems(VerticalAlign.Center);
            Row.bindContextMenu({ builder: () => {
                    this.rowContextMenu.call(this);
                } }, ResponseType.LongPress);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.layoutWeight(1);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                if (this.selectionMode) {
                    this.onToggleSelect(ObservedObject.GetRawObject(this.mail));
                }
                else {
                    this.onOpen(ObservedObject.GetRawObject(this.mail));
                }
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectionMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create();
                        Stack.width(22);
                        Stack.height(22);
                        Stack.borderRadius(11);
                        Stack.backgroundColor(this.selected ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : Color.Transparent);
                        Stack.border({
                            width: this.selected ? 0 : 1.5,
                            color: this.selected ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }
                        });
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.selected) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    SymbolGlyph.create({ "id": 125831490, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                    SymbolGlyph.fontSize(13);
                                    SymbolGlyph.fontWeight(FontWeight.Bold);
                                    SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                                }, SymbolGlyph);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    Stack.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopEnd });
            Stack.width(42);
            Stack.height(42);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(initialOf(this.mail.fromName, this.mail.fromAddress));
            Text.width(42);
            Text.height(42);
            Text.borderRadius(21);
            Text.textAlign(TextAlign.Center);
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(Color.White);
            Text.backgroundColor(toneColor(this.mail.fromAddress.length > 0 ? this.mail.fromAddress : this.mail.fromName));
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mail.unread) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width(12);
                        Row.height(12);
                        Row.borderRadius(6);
                        Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Row.border({ width: 2, color: { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } });
                        Row.offset({ x: 2, y: -2 });
                    }, Row);
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.layoutWeight(1);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.fromText());
            Text.fontSize(15);
            Text.fontWeight(this.mail.unread ? FontWeight.Bold : FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mail.starred) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831521, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        SymbolGlyph.fontSize(12);
                        SymbolGlyph.fontColor([{ "id": 16777268, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(formatListTime(this.mail.dateMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mail.hasAttachment) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831934, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        SymbolGlyph.fontSize(13);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.mail.subject.length > 0 ? this.mail.subject : '(无主题)');
            Text.fontSize(14);
            Text.fontWeight(this.mail.unread ? FontWeight.Medium : FontWeight.Regular);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.previewText());
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.lineHeight(17);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.selectionMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.moreButton.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
