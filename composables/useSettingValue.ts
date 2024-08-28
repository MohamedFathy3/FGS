export function useSettingValue<T>(name: string): T | null | any {
    const data = useSettingsStore();
    const setting = (data.settings as PublicSetting[]).find((s) => s.name === name);
    if (setting) {
        return setting.value as T;
    }

    return null;
}
