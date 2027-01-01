.class public final Luz/myscreen/phone/Key;
.super Ljava/lang/Object;

# The author's program in the car holds the two files CarPlay needs. Ours reads them from there.
.method public static assets(Landroid/content/Context;)Landroid/content/res/AssetManager;
    .locals 2

    :try_start_0
    const-string v0, "com.carlink.app"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->createPackageContext(Ljava/lang/String;I)Landroid/content/Context;

    move-result-object v0

    invoke-virtual {v0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    return-object v0

    :catchall_0
    invoke-virtual {p0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v0

    return-object v0
.end method
