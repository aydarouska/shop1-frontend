import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as AuthApi from "../api/auth";
import { getErrorMessage } from "../api/errors";

// تسجيل الدخول: بيرجع { user, token } ونخزن التوكن في localStorage
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await AuthApi.login({ email, password });
      return res.data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// إنشاء حساب جديد
// تم تعديلها: بيانات التسجيل الجديده (الاسم الاول و الاخير - الايميل - الموبايل - تأكيد الباسورد - الموافقه على الشروط)
// السيرفر بيرجع { user, token, delivery } و delivery فيها حاله ارسال الاكواد
export const registerUser = createAsyncThunk("auth/register", async (form, { rejectWithValue }) => {
  try {
    const res = await AuthApi.register(form);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// تم الاضافه: تأكيد الايميل او الموبايل بالكود
// بيرجع بيانات المستخدم بعد التحديث (emailVerified / phoneVerified / isVerified)
export const verifyCode = createAsyncThunk("auth/verifyCode", async ({ channel, code }, { rejectWithValue }) => {
  try {
    const res = await AuthApi.verifyCode(channel, code);
    return res.data.data.user;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// تم الاضافه: طلب كود جديد لقناه معينه
export const resendCode = createAsyncThunk("auth/resendCode", async (channel, { rejectWithValue }) => {
  try {
    const res = await AuthApi.resendCode(channel);
    return res.data.data.delivery;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// تم الاضافه: تعديل رقم الموبايل (و السيرفر بيبعت كود للرقم الجديد)
export const changePhone = createAsyncThunk("auth/changePhone", async (phone, { rejectWithValue }) => {
  try {
    const res = await AuthApi.changePhone(phone);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// جلب بيانات المستخدم الحالي لو فيه توكن محفوظ (عند فتح الموقع)
export const fetchMe = createAsyncThunk("auth/fetchMe", async (_, { rejectWithValue }) => {
  try {
    const res = await AuthApi.getMe();
    return res.data.data.user;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// تسجيل الخروج: الخروج الحقيقي هو مسح التوكن من المتصفح
export const logoutUser = createAsyncThunk("auth/logout", async () => {
  try {
    await AuthApi.logout();
  } catch {
    /* حتى لو الطلب فشل بنعمل خروج من المتصفح عادى */
  }
});

const hasToken = () => {
  try {
    return Boolean(localStorage.getItem("token"));
  } catch {
    return false;
  }
};

const initialState = {
  user: null,
  // true أثناء التحقق من التوكن عند أول تحميل للموقع
  initializing: hasToken(),
  status: "idle",
  error: null,
  // تم الاضافه: اكواد وضع العرض التجريبى (بتيجى من السيرفر بس لو SHOW_DEV_CODES=true)
  devCodes: {},
};

// بيحفظ اكواد العرض التجريبى اللى جت مع الرد (لو موجوده)
const saveDevCodes = (state, delivery) => {
  if (delivery?.devCodes) state.devCodes = { ...state.devCodes, ...delivery.devCodes };
};

const setSession = (state, action) => {
  state.status = "succeeded";
  state.user = action.payload.user;
  localStorage.setItem("token", action.payload.token);
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, setSession)
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        setSession(state, action);
        saveDevCodes(state, action.payload.delivery);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchMe.pending, (state) => {
        state.initializing = true;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.initializing = false;
        state.user = action.payload;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.initializing = false;
        state.user = null;
        localStorage.removeItem("token");
      })
      // تأكيد الكود نجح: نحدث بيانات المستخدم و نشيل كود القناه دى
      .addCase(verifyCode.fulfilled, (state, action) => {
        state.user = action.payload;
        // action.meta.arg = اللى اتبعت للـ thunk ({ channel, code })
        const { [action.meta.arg.channel]: _done, ...rest } = state.devCodes;
        state.devCodes = rest;
      })
      .addCase(resendCode.fulfilled, (state, action) => {
        saveDevCodes(state, action.payload);
      })
      .addCase(changePhone.fulfilled, (state, action) => {
        state.user = action.payload.user;
        saveDevCodes(state, action.payload.delivery);
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.devCodes = {};
        state.user = null;
        state.status = "idle";
        localStorage.removeItem("token");
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
