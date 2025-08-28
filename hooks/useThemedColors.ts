import {useThemeColor} from "@/hooks/useThemeColor.ts";


export function useThemedColors() {
    const textColor = useThemeColor({}, "text");
    const borderColor = useThemeColor({}, "border");
    const backgroundColor = useThemeColor({}, "background");
    const placeholderColor = useThemeColor({}, "placeholder");

    return { textColor, borderColor, backgroundColor, placeholderColor };
}