import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    slate: '#64748B',
    border: '#E2E8F0',
    headerBg: '#F5F6FB',
    white: '#FFFFFF',
};

const ROW_HEIGHT = 46;
const VISIBLE_ROWS = 6;
const TABLE_WIDTH = 720;

let VOTERS = [
    {
        name: 'Karan Shah',
        age: 38,
        gender: 'M',
        contact: '+91 94567 89012',
        address: 'Whitefield',
        category: 'Gen',
    },
    {
        name: 'Neha Gupta',
        age: 47,
        gender: 'F',
        contact: '+91 92345 67890',
        address: 'BTM Layout',
        category: 'General',
    },
    {
        name: 'Ananya Kumar',
        age: 28,
        gender: 'F',
        contact: '+91 98765 43210',
        address: 'Jayanagar, Blr',
        category: 'Gen',
    },
    {
        name: 'Rahul Sharma',
        age: 45,
        gender: 'M',
        contact: '+91 87654 32109',
        address: 'Basavanagudi, Blr',
        category: 'OBC',
    },
    {
        name: 'Meera Desai',
        age: 62,
        gender: 'F',
        contact: '+91 76543 21098',
        address: 'JP Nagar, Blr',
        category: 'Gen',
    },
    {
        name: 'Vikram Naik',
        age: 34,
        gender: 'M',
        contact: '+91 65432 10987',
        address: 'Banashankari, Blr',
        category: 'SC',
    },
    {
        name: 'Priya Singh',
        age: 29,
        gender: 'F',
        contact: '+91 98765 43210',
        address: 'Koramangala',
        category: 'OBC',
    },
    {
        name: 'Arjun Rao',
        age: 41,
        gender: 'M',
        contact: '+91 99887 76655',
        address: 'Jayanagar',
        category: 'SC',
    },
];

export const VotersTable = () => {
    const translateY = useSharedValue(0);
    const scrollDistance = VOTERS.length * ROW_HEIGHT;

    VOTERS = [...VOTERS, ...VOTERS, ...VOTERS];

    useEffect(() => {
        translateY.value = withRepeat(
            withTiming(-scrollDistance, {
                duration: 10000,
                easing: Easing.linear,
            }),
            -1,
            false
        );
    }, [scrollDistance, translateY]);

    const animatedRowsStyle = useAnimatedStyle(() => ({
        transform: [
            {
                translateY: translateY.value,
            },
        ],
    }));

    return (
        <View style={styles.card}>
            <Text style={styles.title}>
                Voters Table
            </Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
            >
                <View style={styles.table}>
                    <View style={styles.tableHeader}>
                        <HeaderCell
                            label="Name"
                            width={160}
                        />

                        <HeaderCell
                            label="Age"
                            width={80}
                        />

                        <HeaderCell
                            label="Gender"
                            width={80}
                        />

                        <HeaderCell
                            label="Contact Number"
                            width={160}
                        />

                        <HeaderCell
                            label="Address"
                            width={160}
                        />

                        <HeaderCell
                            label="Category"
                            width={160}
                        />
                    </View>

                    <View style={styles.rowsWindow}>
                        <Animated.View style={animatedRowsStyle}>
                            {[...VOTERS, ...VOTERS].map((voter, index) => (
                                <View
                                    key={`${voter.contact}-${index}`}
                                    style={styles.tableRow}
                                >
                                    <BodyCell
                                        value={voter.name}
                                        width={160}
                                        strong
                                    />

                                    <BodyCell
                                        value={String(voter.age)}
                                        width={80}
                                    />

                                    <BodyCell
                                        value={voter.gender}
                                        width={80}
                                    />

                                    <BodyCell
                                        value={voter.contact}
                                        width={160}
                                    />

                                    <BodyCell
                                        value={voter.address}
                                        width={160}
                                    />

                                    <BodyCell
                                        value={voter.category}
                                        width={160}
                                    />
                                </View>
                            ))}
                        </Animated.View>
                    </View>
                </View>
            </ScrollView>

            <Pressable style={styles.viewAllButton}>
                <Text style={styles.viewAllText}>
                    View All
                </Text>
            </Pressable>
        </View>
    );
};

type CellProps = {
    label?: string;
    value?: string;
    width: number;
    strong?: boolean;
};

function HeaderCell({
    label,
    width,
}: CellProps) {
    return (
        <Text
            style={[
                styles.headerCell,
                {
                    width,
                },
            ]}
        >
            {label}
        </Text>
    );
}

function BodyCell({
    value,
    width,
    strong = false,
}: CellProps) {
    return (
        <Text
            numberOfLines={1}
            style={[
                styles.bodyCell,
                strong && styles.bodyCellStrong,
                {
                    width,
                },
            ]}
        >
            {value}
        </Text>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: 18,
        padding: 18,
        borderRadius: 28,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        elevation: 4,
    },
    title: {
        color: COLORS.navy,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.5,
        marginBottom: 16,
    },
    table: {
        width: TABLE_WIDTH,
    },
    tableHeader: {
        height: 42,
        paddingHorizontal: 12,
        borderRadius: 0,
        backgroundColor: COLORS.headerBg,
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerCell: {
        color: '#574237',
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
    rowsWindow: {
        height: ROW_HEIGHT * VISIBLE_ROWS,
        overflow: 'hidden',
    },
    tableRow: {
        height: ROW_HEIGHT,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(226,232,240,0.8)',
    },
    bodyCell: {
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '600',
        paddingRight: 12,
    },
    bodyCellStrong: {
        fontWeight: '800',
    },
    viewAllButton: {
        alignSelf: 'center',
        marginTop: 18,
        height: 38,
        minWidth: 126,
        paddingHorizontal: 24,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.brown,
        shadowColor: COLORS.brown,
        shadowOpacity: 0.25,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 5,
        },
        elevation: 4,
    },
    viewAllText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.4,
    },
});
