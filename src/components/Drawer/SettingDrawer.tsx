import { ColorPicker, Drawer, Form, Slider, Switch, theme } from 'antd'
import { blossomSelectImg, colorWheelImg, darkSelectImg, defaultSelectImg, leafSelectImg } from '../../assets';
import { AllThemeType, customColors, setAlpha, setBgImg, setBorderRadius, setCompactMode, setPrimaryColor, togglePreset, toggleTheme } from '../../redux/slices/themeSlice';
import { AggregationColor } from 'antd/es/color-picker/color';
import { useAppDispatch, useAppSelector } from '../../redux/store';
import { useEffect, useState } from 'react';
import { toggleSettingsDrawer } from '../../redux/slices/tempSlice';

const presetColorList = Array.from(new Set(
    Object.values(customColors).map(({ color }) => color?.toLowerCase())
))

const bgImgByColor = new Map<string, string>(
    Object.values(customColors).map((c) => [c.color.toLowerCase(), c.bgImg])
);



const SettingDrawer: React.FC = () => {

    const {
        token: { borderRadius }
    } = theme.useToken();

    const presets = [
        { "label": "Preset", "key": "Preset", colors: presetColorList }
    ]

    interface ThemeValuesType {
        lightTheme: boolean;
        primary: {
            bgImg: string;
            color: string;
        };
        borderRadius: number;
        alpha: number;
        compact: boolean;
        extraFn: () => void;
    };

    const customTheme: Record<AllThemeType, ThemeValuesType> = {
        system: {
            lightTheme: window.matchMedia('(prefers-color-scheme: light)').matches,
            primary: customColors.system,
            borderRadius: 6,
            compact: false,
            alpha: 1,
            extraFn: () => {
                localStorage.removeItem("theme");
            }
        },
        light: {
            lightTheme: true,
            primary: customColors.light,
            borderRadius: 6,
            compact: false,
            alpha: 1,
            extraFn: () => {
                dispatch(toggleTheme(true));
            }
        },
        dark: {
            lightTheme: false,
            primary: customColors.dark,
            borderRadius: 6,
            compact: false,
            alpha: 1,
            extraFn: () => {
                dispatch(toggleTheme(false));
            }
        },
        blossom: {
            lightTheme: true,
            primary: customColors.blossom,
            borderRadius: 16,
            compact: false,
            alpha: 0.5,
            extraFn: () => {
                dispatch(toggleTheme(true));
            }
        },
        blueJelly: {
            lightTheme: true,
            primary: customColors.blueJelly,
            borderRadius: 6,
            compact: false,
            alpha: 0.5,
            extraFn: () => {
                dispatch(toggleTheme(true));
            }
        },
    }

    interface PreBuiltThemeType {
        label: string;
        key: AllThemeType;
        imgSrc: string;
        value: ThemeValuesType
    };

    const themeOptions: PreBuiltThemeType[] = [
        { label: 'System', key: 'system', imgSrc: defaultSelectImg, value: customTheme.system },
        { label: 'Light', key: 'light', imgSrc: defaultSelectImg, value: customTheme.light },
        { label: 'Dark', key: 'dark', imgSrc: darkSelectImg, value: customTheme.dark },
        // { label: 'Document', key: 'document', imgSrc: leafSelectImg, value: customTheme.blossom },
        { label: 'Blossom', key: 'blossom', imgSrc: blossomSelectImg, value: customTheme.blossom },
        { label: 'Blue Jelly', key: 'blueJelly', imgSrc: leafSelectImg, value: customTheme.blueJelly },
    ];

    const dispatch = useAppDispatch();

    const settingsDrawer = useAppSelector((state) => state.tempSlice.settingsDrawer);
    const lightTheme = useAppSelector((state) => state.themeSlice.lightTheme);
    const compactMode = useAppSelector((state) => state.themeSlice.compactMode);

    const borderRadiusState = useAppSelector((state) => state.themeSlice.borderRadius);
    const alpha = useAppSelector((state) => state.themeSlice.alpha);
    const primaryColor = useAppSelector((state) => state.themeSlice.primaryColor);
    const presetTheme = useAppSelector((state) => state.themeSlice.presetTheme);

    const [localRadius, setLocalRadius] = useState(borderRadiusState);
    const [localAlpha, setLocalAlpha] = useState(alpha);
    const [localColor, setLocalColor] = useState<string>(primaryColor);
    const [preBuiltThemeState, setPreBuiltThemeState] = useState(presetTheme);

    useEffect(() => {
        setLocalRadius(borderRadiusState);
    }, [borderRadiusState]);

    useEffect(() => {
        setLocalAlpha(alpha);
    }, [alpha]);

    useEffect(() => {
        setLocalColor(primaryColor);
    }, [primaryColor]);

    useEffect(() => {
        setPreBuiltThemeState(presetTheme);
    }, [presetTheme]);

    const onClose = () => {
        dispatch(toggleSettingsDrawer(false))
    };

    const handleTheme = (checked: boolean) => {
        dispatch(toggleTheme(!checked));
    };

    const handleCompactMode = (checked: boolean) => {
        dispatch(setCompactMode(checked));
    };

    const handleColorChange = (newColor: AggregationColor) => {
        setLocalColor(newColor.toHex());
    };

    const onColorChangeComplete = (colorObj: AggregationColor | string) => {
        const newColor = colorObj instanceof AggregationColor ? '#' + colorObj.toHex() : colorObj;

        setLocalColor(newColor);
        const newBgImg = bgImgByColor.get(`#${newColor?.toLowerCase()}`) ?? "";

        dispatch(setPrimaryColor(newColor));
        dispatch(setBgImg(newBgImg));
    };

    const handlePreBuiltTheme = (v: PreBuiltThemeType) => {
        setPreBuiltThemeState(v.key)

        dispatch(toggleTheme(v.value.lightTheme));
        dispatch(setPrimaryColor(v.value.primary.color));
        dispatch(setBgImg(v.value.primary.bgImg));
        dispatch(setBorderRadius(v.value.borderRadius));
        dispatch(setCompactMode(v.value.compact));
        dispatch(setAlpha(v.value.alpha));
        dispatch(togglePreset(v.key));
    }

    return (
        <Drawer
            title={"My Theme"}
            placement="right"
            size={"default"}
            onClose={onClose}
            open={settingsDrawer}
            destroyOnClose
            classNames={{ body: `[color-scheme:light] dark:[color-scheme:dark]` }}
        >
            {/* <Form
                form={form}
                layout="vertical"
                onFinish={onFormFinish}
                initialValues={{
                    preBuiltTheme: "default",
                    darkTheme: lightTheme,
                    borderRadius: 4,
                    compactMode: false,
                    alpha: 1
                }}
            > */}

            <Form.Item
                layout='vertical'
                // name="theme"
                label="Theme"
            >
                <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-4">
                    {themeOptions.map(option => {
                        const isSelected = preBuiltThemeState === option.key;
                        return (
                            <div
                                key={option.key}
                                className='cursor-pointer flex flex-col justify-center items-center gap-0.5'
                                onClick={() => handlePreBuiltTheme(option)}
                            >
                                <div
                                    style={{ borderRadius: borderRadius }}
                                    className={`overflow-hidden border-2 duration-200 ${isSelected ? 'border-colorPrimary' : 'border-transparent'}`}
                                >
                                    <img
                                        style={{ borderRadius: borderRadius - 1 }}
                                        className='p-0.5'
                                        src={option.imgSrc}
                                        alt={option.label}
                                    />
                                </div>
                                <span>{option.label}</span>
                            </div>
                        );
                    })}
                </div>
            </Form.Item>

            <Form.Item
                layout='vertical'
                label="Primary Color"
                // name="borderRadius"
                className='!m-0'
            >
                <div className="flex gap-1 flex-wrap">
                    {presetColorList.map(color => {
                        const selected = localColor?.toLowerCase() === color?.toLowerCase();
                        return (
                            <div key={color}
                                className={`border-2 rounded-full p-0.5 cursor-pointer ${selected ? 'border-colorPrimary' : 'border-transparent'} `}
                            >
                                <div
                                    onClick={() => onColorChangeComplete(color)}
                                    className={`size-6 rounded-full`}
                                    style={{ backgroundColor: color }}
                                />
                            </div>
                        )
                    })}

                    <ColorPicker
                        presets={presets}
                        value={localColor}
                        onChange={handleColorChange}
                        onChangeComplete={onColorChangeComplete}
                        disabledAlpha
                        placement='top'
                    >
                        <div className={`border-2 rounded-full p-0.5 cursor-pointer ${!presetColorList.includes(primaryColor.toLowerCase()) ? 'border-colorPrimary' : 'border-transparent'} `}>
                            <img className={`size-6 rounded-full`} src={colorWheelImg} alt="color Wheel" />
                        </div>
                    </ColorPicker>
                </div>

            </Form.Item>


            <Form.Item
                layout='vertical'
                label="Border Radius"
                // name="borderRadius"
                className='!m-0'
            >
                <Slider
                    onChange={(v) => setLocalRadius(v)}
                    onChangeComplete={(v) => dispatch(setBorderRadius(v))}
                    value={localRadius}
                    min={0}
                    max={20}
                />
            </Form.Item>

            <Form.Item
                layout='vertical'
                label="Alpha"
                // name="alpha"
                className='!m-0'
            >
                <Slider
                    onChange={(v) => setLocalAlpha(v)}
                    onChangeComplete={(v) => dispatch(setAlpha(v))}
                    value={localAlpha}
                    min={0}
                    max={1}
                    step={0.01}
                    tooltip={{ formatter: (value) => `${value}` }}
                />
            </Form.Item>

            <div className='grid grid-cols-2'>
                <Form.Item
                    layout='vertical'
                    label="Dark Theme"
                    // name="lightTheme"
                    valuePropName="checked"
                >
                    <Switch
                        onChange={handleTheme}
                        checked={!lightTheme}
                    />
                </Form.Item>

                <Form.Item
                    layout='vertical'
                    label="Compact Mode"
                    // name="compactMode"
                    valuePropName="checked"
                >
                    <Switch
                        onChange={handleCompactMode}
                        checked={compactMode}
                    />
                </Form.Item>
            </div>
            {/* </Form> */}
        </Drawer >
    );
};

export default SettingDrawer