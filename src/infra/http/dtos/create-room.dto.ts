export interface CreateRoomDto {
  readonly title: string;
  readonly password: string;
  readonly author: {
    readonly id: string;
    readonly name: string;
  };
}
