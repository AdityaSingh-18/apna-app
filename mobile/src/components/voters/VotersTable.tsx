import { ScrollView, StyleSheet, Text, View } from 'react-native';

const COLORS = {
    navy: '#0D1B2A',
    slate: '#64748B',
    headerBg: '#F5F6FB',
};

const TABLE_WIDTH = 720;

type Voter = {
    id: number;
    name: string;
    age: number;
    gender: 'M' | 'F';
    contact: string;
    address: string;
    category: 'General' | 'OBC' | 'SC' | 'ST' | 'Gen';
};

type VotersTableProps = {
    voters: Voter[];
};

export const VotersTable = ({
    voters,
}: VotersTableProps) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
        >
            <View style={styles.table}>
                <View style={styles.tableHeader}>
                    <HeaderCell label="Name" width={160} />
                    <HeaderCell label="Age" width={80} />
                    <HeaderCell label="Gender" width={80} />
                    <HeaderCell label="Contact Number" width={160} />
                    <HeaderCell label="Address" width={160} />
                    <HeaderCell label="Category" width={160} />
                </View>

                {voters.length > 0 ? (
                    voters.map(voter => (
                        <View
                            key={voter.id}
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
                    ))
                ) : (
                    <View style={styles.emptyRow}>
                        <Text style={styles.emptyText}>
                            No voters found for selected filters.
                        </Text>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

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
    table: {
        width: TABLE_WIDTH,
    },
    tableHeader: {
        height: 42,
        paddingHorizontal: 12,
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
    tableRow: {
        height: 46,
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
    emptyRow: {
        height: 90,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: COLORS.slate,
        fontSize: 13,
        fontWeight: '800',
    },
});
