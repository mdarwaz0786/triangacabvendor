/* eslint-disable react-native/no-inline-styles */
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../../../components/header/Header';

const WalletScreen = ({ navigation }) => {
  const data = [
    { id: '1', date: '18 June 2025', amount: '₹500', status: 'Success' },
    { id: '2', date: '17 June 2025', amount: '₹1000', status: 'Pending' },
    { id: '3', date: '15 June 2025', amount: '₹200', status: 'Failed' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Success':
        return { backgroundColor: '#d1fae5', color: '#047857' };
      case 'Pending':
        return { backgroundColor: '#fef9c3', color: '#92400e' };
      case 'Failed':
        return { backgroundColor: '#fee2e2', color: '#b91c1c' };
      default:
        return {};
    };
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{index + 1}</Text>
      <Text style={styles.cell}>{item.date}</Text>
      <Text style={styles.cell}>{item.amount}</Text>
      <View style={[styles.statusBox, { backgroundColor: getStatusStyle(item.status).backgroundColor }]}>
        <Text style={[styles.statusText, { color: getStatusStyle(item.status).color }]}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <>
      <Header navigation={navigation} title="Wallet" />
      <View style={styles.container}>
        <Text style={styles.title}>Wallet History</Text>

        {/* Table Header */}
        <View style={styles.headerRow}>
          <Text style={[styles.headerCell, { flex: 0.5 }]}>S.no</Text>
          <Text style={[styles.headerCell, { flex: 2 }]}>Date</Text>
          <Text style={[styles.headerCell, { flex: 1.2 }]}>Amount</Text>
          <Text style={[styles.headerCell, { flex: 1 }]}>Status</Text>
        </View>

        {/* Table Rows */}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </>
  );
};

export default WalletScreen;

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    margin: 5,
    padding: 5,
  },
  title: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
    color: '#111827',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#1e3a8a',
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  headerCell: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingVertical: 10,
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    color: '#111827',
  },
  statusBox: {
    flex: 1,
    paddingVertical: 3,
    borderRadius: 10,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
  },
});
