import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// DEMO ONLY: replace with your real OTP API (e.g. Firebase Phone Auth).
const DEMO_OTP = '123456';
const sendOtp = async () => new Promise((done) => setTimeout(done, 700));
const verifyOtp = async (_phone, code) => {
  if (code !== DEMO_OTP) throw new Error('Wrong OTP / गलत OTP (Demo: 123456)');
};

const GREEN = '#1a7a3c';
const DARK_GREEN = '#115429';

export default function LoginScreen({ onLogin = () => { } }) {
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const valid = step === 'phone' ? /^[6-9]\d{9}$/.test(phone) : otp.length === 6;

  const run = async (job) => {
    setBusy(true);
    setError('');
    try {
      await job();
    } catch (e) {
      setError(e.message || 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const requestOtp = () =>
    run(async () => {
      await sendOtp(phone);
      setOtp('');
      setStep('otp');
      setWait(30);
    });

  const submit = () => {
    if (!valid || busy) return;
    if (step === 'phone') {
      requestOtp();
    } else {
      run(async () => {
        await verifyOtp(phone, otp);
        onLogin({ phone });
      });
    }
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN} />
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" bounces={false}>
        {/* Top Hero */}
        <View style={s.hero}>
          <View style={s.logoCircle}>
            <Text style={s.logo}>🌱</Text>
          </View>
          <Text style={s.brand}>KhetiBazar</Text>
          <Text style={s.tag}>खरीदें • बेचें • किराये पर लें</Text>
          <Text style={s.tagSub}>Buy, sell &amp; rent farm machinery directly</Text>

          <View style={s.trustRow}>
            <View style={s.trustPill}>
              <Text style={s.trustText}>✓ 50k+ Farmers</Text>
            </View>
            <View style={s.trustPill}>
              <Text style={s.trustText}>₹0 Commission</Text>
            </View>
          </View>
        </View>

        {/* Bottom Sheet Card */}
        <View style={s.sheet}>
          <View style={s.handle} />

          <Text style={s.title}>{step === 'phone' ? 'Login / लॉगिन' : 'Enter OTP / OTP डालें'}</Text>
          <Text style={s.sub}>
            {step === 'phone'
              ? 'अपना 10 अंकों का मोबाइल नंबर डालें'
              : `6-digit OTP sent to +91 ${phone}`}
          </Text>

          {step === 'phone' ? (
            <View style={[s.inputRow, focused && s.inputRowFocused]}>
              <View style={s.codeBox}>
                <Text style={s.code}>🇮🇳 +91</Text>
              </View>
              <TextInput
                key="phone"
                style={s.input}
                value={phone}
                keyboardType="number-pad"
                maxLength={10}
                placeholder="98765 43210"
                placeholderTextColor="#8b968e"
                accessibilityLabel="Mobile number"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onChangeText={(t) => {
                  setPhone(t.replace(/\D/g, ''));
                  setError('');
                }}
                onSubmitEditing={submit}
              />
              {phone.length === 10 && <Text style={s.checkMark}>✓</Text>}
            </View>
          ) : (
            <>
              <View style={[s.inputRow, focused && s.inputRowFocused]}>
                <TextInput
                  key="otp"
                  style={[s.input, s.otp]}
                  value={otp}
                  keyboardType="number-pad"
                  maxLength={6}
                  autoFocus
                  textContentType="oneTimeCode"
                  autoComplete="sms-otp"
                  placeholder="••••••"
                  placeholderTextColor="#a3aea6"
                  accessibilityLabel="6 digit OTP"
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  onChangeText={(t) => {
                    setOtp(t.replace(/\D/g, ''));
                    setError('');
                  }}
                  onSubmitEditing={submit}
                />
              </View>

              <View style={s.demoRow}>
                <Text style={s.demoText}>Demo OTP: <Text style={s.demoBold}>123456</Text></Text>
                <TouchableOpacity
                  onPress={() => {
                    setOtp(DEMO_OTP);
                    setError('');
                  }}
                  style={s.quickFillBtn}
                >
                  <Text style={s.quickFillText}>Auto Fill</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {!!error && (
            <View style={s.errorBox}>
              <Text style={s.error}>⚠️ {error}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[s.button, (!valid || busy) && s.disabled]}
            onPress={submit}
            disabled={!valid || busy}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            {busy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={s.buttonText}>
                {step === 'phone' ? 'Get OTP / OTP भेजें →' : 'Verify & Login ✓'}
              </Text>
            )}
          </TouchableOpacity>

          {step === 'otp' && (
            <View style={s.links}>
              <TouchableOpacity
                disabled={busy}
                onPress={() => {
                  setStep('phone');
                  setError('');
                }}
              >
                <Text style={s.link}>← Change number</Text>
              </TouchableOpacity>
              <TouchableOpacity disabled={wait > 0 || busy} onPress={requestOtp}>
                <Text style={[s.link, wait > 0 && s.muted]}>
                  {wait > 0 ? `Resend in ${wait}s` : 'Resend OTP'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={s.terms}>
            लॉगिन करके आप हमारी शर्तों और गोपनीयता नीति से सहमत होते हैं।
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: GREEN },
  scroll: { flexGrow: 1 },
  hero: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingTop: 52,
    paddingBottom: 28,
    minHeight: 280,
  },
  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  logo: { fontSize: 42 },
  brand: { fontSize: 34, fontWeight: '800', color: '#fff', letterSpacing: 0.4 },
  tag: { fontSize: 15.5, fontWeight: '700', color: '#e8f7ec', marginTop: 6, textAlign: 'center' },
  tagSub: { fontSize: 13.5, color: '#cfead6', marginTop: 2, textAlign: 'center' },
  trustRow: { flexDirection: 'row', gap: 10, marginTop: 18 },
  trustPill: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  trustText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 36,
    elevation: 10,
  },
  handle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#dce2dd',
    alignSelf: 'center',
    marginBottom: 18,
  },
  title: { fontSize: 23, fontWeight: '800', color: '#132016' },
  sub: { fontSize: 14.5, color: '#5f6c62', marginTop: 4, marginBottom: 20 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.6,
    borderColor: '#cfd8d1',
    borderRadius: 14,
    paddingRight: 14,
    height: 58,
    backgroundColor: '#f8faf8',
    overflow: 'hidden',
  },
  inputRowFocused: {
    borderColor: GREEN,
    backgroundColor: '#ffffff',
  },
  codeBox: {
    height: '100%',
    justifyContent: 'center',
    paddingHorizontal: 14,
    backgroundColor: '#edf3ee',
    borderRightWidth: 1,
    borderRightColor: '#d7e0d9',
    marginRight: 12,
  },
  code: { fontSize: 16, fontWeight: '700', color: '#132016' },
  input: { flex: 1, fontSize: 18, fontWeight: '600', color: '#132016' },
  checkMark: { fontSize: 18, fontWeight: '900', color: GREEN },
  otp: { textAlign: 'center', letterSpacing: 12, fontSize: 24, paddingHorizontal: 14 },
  demoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#edf7f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  demoText: { fontSize: 13, color: DARK_GREEN },
  demoBold: { fontWeight: '800' },
  quickFillBtn: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#b7dec2',
  },
  quickFillText: { color: GREEN, fontSize: 12, fontWeight: '800' },
  errorBox: {
    marginTop: 10,
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  error: { color: '#b91c1c', fontSize: 13, fontWeight: '600' },
  button: {
    backgroundColor: GREEN,
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    elevation: 3,
  },
  disabled: { opacity: 0.45 },
  buttonText: { color: '#ffffff', fontSize: 16.5, fontWeight: '800' },
  links: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  link: { color: GREEN, fontSize: 14.5, fontWeight: '700', paddingVertical: 6 },
  muted: { color: '#7b857d' },
  terms: {
    marginTop: 22,
    textAlign: 'center',
    fontSize: 12,
    color: '#738076',
    lineHeight: 17,
  },
});

