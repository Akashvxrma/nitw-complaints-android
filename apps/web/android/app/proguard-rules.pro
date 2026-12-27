# Capacitor and its plugins ship their own keep rules (consumerProguardFiles), so none are repeated here.

# Readable crash reports, without the original file names.
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# The social login plugin writes to Log directly, so Capacitor's loggingBehavior does not cover it.
-assumenosideeffects class android.util.Log {
    public static int v(...);
    public static int d(...);
    public static int i(...);
}
