import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Expense {
  id: number;
  title: string;
  amount: number;
}

export default function BudgetApp() {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(expenses.reduce((s, e) => s + e.amount, 0));
  }, [expenses]);

  const balance = income - total;

  const addExpense = () => {
    if (!title || !amount) return;

    setExpenses(prev => [
      ...prev,
      { id: Date.now(), title, amount: Number(amount) },
    ]);

    setTitle('');
    setAmount('');
  };

  const renderItem = ({ item }: { item: Expense }) => (
    <View style={styles.expenseRow}>
      <Text style={styles.expenseTitle}>{item.title}</Text>
      <Text style={styles.expenseAmount}>
        ₦{item.amount.toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#1e3a8a', '#312e81']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Budget</Text>
        <Text style={styles.headerSub}>
          Simple personal finance
        </Text>
      </LinearGradient>

      {/* Balance */}
      <View style={styles.balanceBox}>
        <Text style={styles.balanceLabel}>Current Balance</Text>
        <Text style={styles.balanceValue}>
          ₦{balance.toFixed(2)}
        </Text>
      </View>

      {/* Inputs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Income</Text>
        <TextInput
          style={styles.input}
          placeholder="Monthly income"
          keyboardType="numeric"
          value={income.toString()}
          onChangeText={t => setIncome(Number(t) || 0)}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Add Expense</Text>
        <TextInput
          style={styles.input}
          placeholder="Description"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <TouchableOpacity onPress={addExpense}>
          <LinearGradient
            colors={['#1e3a8a', '#312e81']}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Add Expense</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* List */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false} >
        <Text style={styles.sectionTitle}>Expenses</Text>
        <FlatList
          data={expenses}
          keyExtractor={i => i.id.toString()}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.empty}>
              No expenses yet
            </Text>
          }
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },

  /* Header */
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 1,
  },
  headerSub: {
    marginTop: 4,
    fontSize: 14,
    color: '#c7d2fe',
  },

  /* Balance */
  balanceBox: {
    margin: 24,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: '600',
    marginTop: 6,
    color: '#020617',
  },

  /* Sections */
  section: {
    marginHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
    color: '#334155',
  },

  input: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    fontSize: 16,
    elevation: 1,
  },

  /* Button */
  button: {
    marginTop: 6,
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },

  /* Expense list */
  expenseRow: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expenseTitle: {
    fontSize: 15,
    color: '#020617',
  },
  expenseAmount: {
    fontSize: 15,
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    color: '#94a3b8',
    marginTop: 20,
  },
});