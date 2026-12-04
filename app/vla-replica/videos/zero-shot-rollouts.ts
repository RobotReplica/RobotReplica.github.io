// Drive file IDs ordered by run number (1–5) within each benchmark task.
export const zeroShotRollouts: Record<string, Record<number, readonly string[]>> = {
  "claude-fable-5-2": {
    2: ["1hSCgHSdTEooMT45rzq1FzeG4-ACMGHc-", "1U9MKaKrRhZ-lZYPmdEarYfBM6lR5n8GN", "1tbbLdIJqY9pPm5cn3qnl1scWyiTF_MgL", "1fWIokjqSKStejDWFASC4ji52drEKyIMa", "1Yp7M-AYC6-h4DfH9I_BsizEheNl1azrg"],
    4: ["1XlFo-80TEBsJC-OYA8L2ewmqigJxkFuI", "1XJHayqBzEM5BDCHKHnEtuIe3oYg14t3Z", "1cN79feH_w8ekzoSIGcgcNVkcpi1fWfCm", "1qAQhajZHsOJT4j_wMfVdry_O20NbGsos", "1FdThhpzBlBmatpwHHJyxOy7-1Mi7ziiX"],
    6: ["1g4G2mAZI95oOgCH3IRdX5hwpwz-NoQzz", "1_bQJzYdc643vx5VDdCY2Wi7fdGe-Jz-g", "1WJlhN3Naw6WBsMUJys6dWNgph_F5Rjrn", "1PzDBXzZ0Gm-7bRyGHuehiAby57iWXPBM", "15y0f9VcVn2oqYmmB1iqhkEJ7QpV2OAUI"],
    9: ["15SEqopScxiwjDS-IhB681hk3BwiZJUCN", "16gELnQrSu_ZwmU6qbDRnBpN-bDQeeOxp", "1jgO4SRYINRgwUZegqR3udNgvxX--A3pH", "1hpIZ50nlo1i6XA-ymieKkKBuBPbyqVCB", "1xmdPUoONS_vvvkjuR-87iSoeS2KDRw25"],
    10: ["1UIVXN8l5zOAfPDozmDWGc35N0lftgNEJ", "1oIDjfAy_W_UHnCOs7pXbSwCsSTdBAUnV", "1yY58nGn9L6BfjH-OC36Mz6QzUdCx-0dr", "1j8ZXQPV7TFCOpnsTzw4zJX4HspMQZdbF", "1Gw7DuSfzY2ZK9lrtV2mrm2nEpoPwzCXx"],
  },
  "gemini-4-neon": {
    2: ["1t-mLFT4n_JmvLan9BczIlxouKNgNWA0H", "1t_bruvKZJUEV6pzKeO7Uz1tlbmq_02R5", "1stylOT401bsuS9xhgsOn8IPo7YNWhynn", "1rz-6C7L9ECTav3qN7Yd_FWqBY-GGm5kr", "1w4na1-BQb0uB4iXUwamy4UVqajjJq1rV"],
    4: ["1WuGrwNO5jpzjn55l8EZqBEJLtJdqIPRr", "1iLhAIjgHve8Ku3Wnn25Ofcju8fLiyf0J", "1WuvxaQJ_uju5TBoSJizcFVNdV2J2sscr", "11SB_-nnesKfDd74FN2aMuj-mHVdA5Wi5", "1hmpGgd3WvG8c6DD4l5TWHVYgJu01rXCG"],
    6: ["1iUInAO3XEccbLChyT3LJfa1DEz9iTzJ3", "1G3qsnWVde7WIvuoUInJQ-6ZinHXwQedE", "1iRMMRSTxUFfvY0PxbsFeRzM3mVRI8KwZ", "1Nz6zVyv402Ahccgcn2imy76JOWH0kEyV", "1miXlVGe9zc9cm4xr-HbIlh_OKc5hdgsR"],
    9: ["1fpEVDVIR_WHF2YDRvahiB-aMZu9kON-w", "1j-NuVMD7TuJXPSEEfOoNPhCpv9QKzRx2", "1nVwdJQ2gT7dbe_b5bxZ_Wbe8Otj0tyUk", "1MQTawJmXpBAbMezXDJtYrfdEV6MbH8mG", "17j2AlA7A1lemxLjYLUG0bJ0FIbu4d-F5"],
    10: ["1dNUxx6eDBpIa-xCgZimkLHO587jRXWqX", "19R1g12BLG16ZSxUecgX924QUxhU7Ns13", "1SPj6omTAMiw3L9GbmmLQFBNPijVbMmVJ", "1yMfjcpAiElTE6tFwYRGucXIw6W3h5Ec1", "1v-yd1ZS0pizkFGKcpSqMNATF6XRkHObP"],
  },
  "gpt-6-2-astra": {
    2: ["1dYRbprWbGHnk1PhFz21fCCIIGxZkDYwB", "1HvpFjZtJGX2MTQAVkc1GwNfUuPz9oacB", "19gOD1HADO3wW9WJ1x5IQlylwY44gUhMG", "1abh6eEw5xELHOuJ_6N-xZqHDsMyiJIV2", "1_xilvJKivMgpQCYGTlsXuR4REBybdpTD"],
    4: ["1JdU9hZ19HxXbffznvPwujOfcpdh_KZse", "1cV4EBFW01NUFBm7VXd7pBd5eoIyr8VAc", "1OiZttoYDMlpWznU_ZyyJCl9DFhkVCWOg", "1Vld-gVwNDkX7gAPbE5wwpw5eKZSaq9jF", "1yjPf-CIsxzz9K8M8fo3fvha858_V1lX-"],
    6: ["1n9bHh20xJ36vQ9C4F3F9RoaQTuRc1Sfw", "1jZZtk7NPXIEv7yXZFQlS4iF97scqJBS2", "10XULiqwhxbpzzDr3QXZaifFYADwVe0ja", "1jMiHqQJ_itucB-YLsZx1dBtBQW1vcqEw", "10Zmy_fUIVknxgEWL6Yj1W2KM445_I_h1"],
    9: ["1BOzmzA3qWU1naO0hD1zFZfW3gqqZaXdt", "1O5AxPZ2wXhTwupMC-LuLCfW2bz1wma9w", "13oRrDZrGVZN0VwoVtzKw95t5hlORtWBq", "1HiWZ5GJhvCx4vxOF_PCUPk7SJ9bj33Aa", "1lW32KxhHGYfmumZf1PzyVwpxr-d3DShN"],
    10: ["1_ql_OMPQ0RtPdFd1DIJU4Ql9F3ffkOPF", "1vOKhC1X8U9gBColV8MR8lhKdALdghjV5", "1spTnipdFKCQRta1rmZBO8S758hK8daWW", "1f7RBHPWexrqjMYq9OV3ie68JmWYUKqn-", "13ubpkZ4rjvjy6bUBR4HIBPhZ7OOwYlMa"],
  },
};
